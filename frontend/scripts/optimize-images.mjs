import { copyFile, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { optimize as optimizeSvg } from "svgo";

const frontendRoot = process.cwd();
const publicRoot = path.join(frontendRoot, "public");
const optimizedRoot = path.join(publicRoot, "assets", "optimized");
const originalsRoot = path.join(frontendRoot, "..", "assets-originals");
const sourceRoots = [
  path.join(originalsRoot, "public", "assets", "healing-hands"),
  path.join(originalsRoot, "public", "assets", "stitch"),
  path.join(originalsRoot, "public", "favicon.png"),
  path.join(originalsRoot, "public", "vite.svg"),
  path.join(originalsRoot, "src", "assets"),
];

const usageByName = {
  "doctor-portrait-concept.png": ["HomePage #our-doctor", "/doctor"],
  "hh-003-laparoscopic-surgery.jpg": ["/", "/treatments", "/treatments/laparoscopic-surgery"],
  "hh-004-minimally-invasive-surgery.jpg": [],
  "laser-hero.png": [
    "HomePage surgical categories",
    "/treatments laser category card",
    "/treatments/laser-proctology hero",
  ],
  "hh-009-general-surgery-consultation.jpg": ["/specialities/general-surgery"],
  "hh-gs-hero.png": ["/specialities/general-surgery hero"],
  "hh-gs-gallbladder-stone.png": ["/specialities/general-surgery conditions"],
  "hh-gs-hernia.png": ["/specialities/general-surgery conditions"],
  "hh-gs-appendix.png": ["/specialities/general-surgery conditions"],
  "hh-gs-cyst.png": ["/specialities/general-surgery conditions"],
  "hh-gyn-hero.png": ["/specialities/gynaecology hero"],
  "hh-gyn-menstrual-bleeding.png": ["/specialities/gynaecology conditions"],
  "hh-gyn-pcos.png": ["/specialities/gynaecology conditions"],
  "hh-gyn-fibroids.png": ["/specialities/gynaecology conditions"],
  "hh-gyn-ovarian-cyst.png": ["/specialities/gynaecology conditions"],
  "hh-gyn-endometriosis.png": ["/specialities/gynaecology conditions"],
  "hh-gyn-antenatal-care.png": ["/specialities/gynaecology conditions"],
  "hh-010-gynaecology-consultation.jpg": ["/specialities/gynaecology"],
  "hh-012-orthopaedics-joint-care.jpg": ["/specialities/orthopaedics"],
  "hh-014-general-medicine-consultation.jpg": ["/specialities/general-medicine"],
  "hh-015-paediatrics-child-care.jpg": ["/specialities/paediatrics"],
  "hh-016-oncosurgery-consultation.jpg": ["/specialities/oncosurgery"],
  "hh-017-modular-operation-theatre.jpg": ["/facilities"],
  "hh-018-intensive-care-unit.jpg": ["/facilities"],
  "hh-019-emergency-care.jpg": ["/facilities"],
  "hh-020-labour-ward.jpg": ["/facilities"],
  "hh-021-inpatient-patient-room.jpg": ["/facilities"],
  "hh-024-laboratory-diagnostics.jpg": ["/facilities"],
  "hh-logo.png": ["Header", "Footer"],
  "hh-hospital-image.png": ["ImageWithFallback fallback"],
  "hospital-care-local.png": ["HomePage hero", "AboutUsPage hero"],
  "favicon.png": ["index.html favicon"],
  "vite.svg": [],
};

const extensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);

async function walk(input) {
  const info = await stat(input);
  if (info.isFile()) return [input];
  const entries = await readdir(input, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const child = path.join(input, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(child)));
    else files.push(child);
  }
  return files;
}

function outputBaseName(file) {
  return path.basename(file, path.extname(file)).replace(/[^a-zA-Z0-9-]/g, "-");
}

function outputDirectory(file) {
  const name = path.basename(file);
  if (name.includes("doctor")) return path.join(optimizedRoot, "doctors");
  if (name.includes("logo") || name === "favicon.png" || name === "vite.svg") {
    return path.join(optimizedRoot, "icons");
  }
  if (name.startsWith("hh-gs-")) {
    return path.join(optimizedRoot, "general-surgery");
  }
  if (name.startsWith("hh-gyn-")) {
    return path.join(optimizedRoot, "gynaecology");
  }
  if (name.startsWith("laser-hero")) {
    return path.join(optimizedRoot, "laser-proctology");
  }
  if (name.includes("facility") || /hh-(017|018|019|020|021|022|023|024|025)-/.test(name)) {
    return path.join(optimizedRoot, "facilities");
  }
  if (/hh-(005|006|007|008)-/.test(name)) return path.join(optimizedRoot, "illustrations");
  if (/hh-(003|004)-/.test(name)) return path.join(optimizedRoot, "surgery");
  return path.join(optimizedRoot, "hospital");
}

function isIllustration(name) {
  return /hh-(005|006|007|008)-/.test(name);
}

function isPngToPreserve(name) {
  return name === "favicon.png" || name === "hh-logo.png";
}

async function optimizeRaster(file) {
  const name = path.basename(file);
  const metadata = await sharp(file).metadata();
  const width = metadata.width ?? 0;
  const height = metadata.height ?? 0;
  const originalBytes = (await stat(file)).size;
  const requestedWidths = [
    ...new Set(
      (name === "favicon.png"
        ? [32, 48, 180]
        : name === "hh-logo.png"
          ? [96, 160, 400]
          : name === "laser-hero.png"
            ? [400, 720, 800, 1200, 1672]
            : [400, 800, 1200, 1920]
      ).filter((candidate) => candidate < width),
    ),
  ];
  const widths = [...new Set([...requestedWidths, width])].sort((a, b) => a - b);
  const outputDir = outputDirectory(file);
  await mkdir(outputDir, { recursive: true });
  const base = outputBaseName(file);
  const outputs = [];

  for (const targetWidth of widths) {
    const targetHeight = Math.round((height / width) * targetWidth);
    const preservePng = isPngToPreserve(name);
    const preserveJpeg = isIllustration(name);
    const extension = preservePng ? "png" : preserveJpeg ? "jpg" : "webp";
    const outputPath = path.join(outputDir, `${base}-${targetWidth}w.${extension}`);
    if (preserveJpeg) {
      await copyFile(file, outputPath);
      outputs.push({
        path: path.relative(publicRoot, outputPath).replaceAll(path.sep, "/"),
        width: targetWidth,
        height: targetHeight,
        bytes: (await stat(outputPath)).size,
        format: extension,
        preservedOriginalFormat: true,
      });
      continue;
    }
    let pipeline = sharp(file).resize({ width: targetWidth, withoutEnlargement: true });
    if (preservePng) pipeline = pipeline.png({ compressionLevel: 9, effort: 10 });
    else if (isIllustration(name)) pipeline = pipeline.webp({ lossless: true, effort: 6 });
    else {
      const quality = name.includes("doctor")
        ? 92
        : /hh-(017|018|019|020|021|022|023|024|025)-/.test(name)
          ? 89
          : name === "hospital-care-local.png"
            ? 82
            : name.startsWith("laser-hero")
              ? 80
              : name.startsWith("hh-003-") || name.startsWith("hh-010-")
                ? 78
                : 90;
      pipeline = pipeline.webp({ quality, effort: 6, smartSubsample: true });
    }
    await pipeline.toFile(outputPath);
    outputs.push({
      path: path.relative(publicRoot, outputPath).replaceAll(path.sep, "/"),
      width: targetWidth,
      height: targetHeight,
      bytes: (await stat(outputPath)).size,
      format: extension,
      preservedOriginalFormat: preservePng,
    });
  }

  return {
    source: path.relative(frontendRoot, file).replaceAll(path.sep, "/"),
    filename: name,
    format: metadata.format,
    width,
    height,
    originalBytes,
    usage: usageByName[name] ?? [],
    outputs,
  };
}

async function optimizeSvgFile(file) {
  const source = await readFile(file, "utf8");
  const result = optimizeSvg(source, { multipass: true });
  const outputPath = path.join(optimizedRoot, "icons", path.basename(file));
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, result.data, "utf8");
  return {
    source: path.relative(frontendRoot, file).replaceAll(path.sep, "/"),
    filename: path.basename(file),
    format: "svg",
    originalBytes: Buffer.byteLength(source),
    usage: usageByName[path.basename(file)] ?? [],
    outputs: [{
      path: path.relative(publicRoot, outputPath).replaceAll(path.sep, "/"),
      bytes: Buffer.byteLength(result.data),
      format: "svg",
    }],
  };
}

const allFiles = (await Promise.all(sourceRoots.map(walk))).flat();
const sourceFiles = [...new Set(allFiles)].filter((file) => extensions.has(path.extname(file).toLowerCase()));
const records = [];
for (const file of sourceFiles) {
  records.push(path.extname(file).toLowerCase() === ".svg" ? await optimizeSvgFile(file) : await optimizeRaster(file));
}

const originalTotalBytes = records.reduce((total, record) => total + record.originalBytes, 0);
const optimizedTotalBytes = records.reduce(
  (total, record) => total + record.outputs.reduce((outputTotal, output) => outputTotal + output.bytes, 0),
  0,
);
const report = {
  generatedAt: new Date().toISOString(),
  originalTotalBytes,
  optimizedTotalBytes,
  bytesSaved: originalTotalBytes - optimizedTotalBytes,
  percentageReduction: Number((((originalTotalBytes - optimizedTotalBytes) / originalTotalBytes) * 100).toFixed(2)),
  keptOriginalFormat: records
    .filter((record) => record.outputs.some((output) => output.preservedOriginalFormat) || record.format === "svg")
    .map((record) => record.filename),
  manualReview: records
    .filter((record) =>
      /doctor|illustration|hospital-exterior|reception|brand-logo|laser-hero/.test(record.filename),
    )
    .map((record) => ({
      filename: record.filename,
      reason: record.filename.includes("doctor")
        ? "Verify identity, consent, and synthetic-image disclosure before publication."
        : record.filename.includes("illustration")
          ? "Clinician review required before patient-education use."
          : "Concept asset; verify against genuine hospital branding or photography.",
    })),
  records,
};

await writeFile(
  path.join(optimizedRoot, "image-report.json"),
  `${JSON.stringify(report, null, 2)}\n`,
  "utf8",
);
await writeFile(
  path.join(optimizedRoot, "image-inventory.json"),
  `${JSON.stringify(records, null, 2)}\n`,
  "utf8",
);
console.log(JSON.stringify({ originalTotalBytes, optimizedTotalBytes, bytesSaved: report.bytesSaved, percentageReduction: report.percentageReduction, images: records.length }, null, 2));
