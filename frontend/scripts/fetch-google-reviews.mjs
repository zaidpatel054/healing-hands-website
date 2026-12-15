#!/usr/bin/env node
/**
 * Fetch the hospital's Google reviews into src/data/googleReviews.json.
 *
 * Uses the Places API (New) with two calls per run:
 *   1. places:searchText  — field mask `places.id` only (IDs-only SKU)
 *   2. places/{placeId}   — rating, userRatingCount and up to five reviews
 *
 * The API key is read from GOOGLE_PLACES_API_KEY, or from `frontend/.env.local`.
 * It is a build-time credential only: nothing here is bundled into the site.
 *
 * Failure is always non-fatal. A missing key, a revoked key or a quota stop
 * leaves the existing snapshot untouched, so a deploy can never break the
 * reviews section or fall back to invented content.
 *
 * Usage:
 *   npm run reviews:fetch
 *   npm run reviews:fetch -- --place-id=ChIJ...
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SNAPSHOT_PATH = join(ROOT, "src/data/googleReviews.json");

/** Matches the listing already linked from the contact page map. */
const SEARCH_QUERY =
  "Healing Hands Multispeciality Hospital, Punekar Towers, New Naubagh Road, Vijayapura, Karnataka 586101";

const PLACE_FIELD_MASK = "id,displayName,rating,userRatingCount,reviews";

const EMPTY_SNAPSHOT = {
  placeId: "",
  rating: null,
  userRatingCount: null,
  fetchedAt: null,
  reviews: [],
};

function log(message) {
  console.log(`[reviews] ${message}`);
}

function warn(message) {
  console.warn(`[reviews] ${message}`);
}

function readKey() {
  const fromEnv = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (fromEnv) return fromEnv;

  const envPath = join(ROOT, ".env.local");
  if (!existsSync(envPath)) return null;

  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*GOOGLE_PLACES_API_KEY\s*=\s*(.*)$/);
    if (!match) continue;
    return match[1].trim().replace(/^["']|["']$/g, "");
  }
  return null;
}

function readSnapshot() {
  if (!existsSync(SNAPSHOT_PATH)) return null;
  try {
    return JSON.parse(readFileSync(SNAPSHOT_PATH, "utf8"));
  } catch {
    return null;
  }
}

function writeSnapshot(snapshot) {
  writeFileSync(SNAPSHOT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
}

/** Never let a raw response body (or the key) reach the logs. */
async function failure(res, label) {
  const body = await res.text().catch(() => "");
  const detail = body.slice(0, 240).replace(/\s+/g, " ");
  return new Error(`${label} failed with HTTP ${res.status}. ${detail}`);
}

async function resolvePlaceId(key) {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id",
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY }),
  });
  if (!res.ok) throw await failure(res, "Text Search");

  const data = await res.json();
  const placeId = data.places?.[0]?.id;
  if (!placeId) throw new Error("Text Search matched no place for the hospital.");
  return placeId;
}

async function fetchPlace(key, placeId) {
  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(
    placeId
  )}?languageCode=en`;

  const res = await fetch(url, {
    headers: {
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": PLACE_FIELD_MASK,
    },
  });
  if (!res.ok) throw await failure(res, "Place Details");
  return res.json();
}

function toSnapshot(place, placeId) {
  const reviews = (place.reviews ?? [])
    .map((review) => {
      const text = (review.text?.text ?? "").trim();
      const originalLanguage = review.originalText?.languageCode ?? null;
      const servedLanguage = review.text?.languageCode ?? null;

      return {
        author: review.authorAttribution?.displayName?.trim() || "Google user",
        authorUrl: review.authorAttribution?.uri ?? null,
        rating: typeof review.rating === "number" ? review.rating : 0,
        relativeTime: review.relativePublishTimeDescription ?? "",
        text,
        publishTime: review.publishTime ?? null,
        translated:
          Boolean(originalLanguage) &&
          Boolean(servedLanguage) &&
          originalLanguage !== servedLanguage,
      };
    })
    // A review with no text has nothing to show; the rating alone is not worth a card.
    .filter((review) => review.text.length > 0);

  return {
    placeId,
    rating: typeof place.rating === "number" ? place.rating : null,
    userRatingCount:
      typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    fetchedAt: new Date().toISOString().slice(0, 10),
    reviews,
  };
}

async function main() {
  const placeIdArg = process.argv
    .find((arg) => arg.startsWith("--place-id="))
    ?.split("=")[1];

  const key = readKey();
  if (!key) {
    warn("GOOGLE_PLACES_API_KEY is not set (checked env and .env.local).");
    if (!readSnapshot()) {
      writeSnapshot(EMPTY_SNAPSHOT);
      warn("Wrote an empty snapshot so the section falls back to a link.");
    } else {
      warn("Keeping the existing snapshot.");
    }
    return;
  }

  try {
    const placeId = placeIdArg ?? (await resolvePlaceId(key));
    log(`Place ID: ${placeId}`);

    const place = await fetchPlace(key, placeId);
    const snapshot = toSnapshot(place, placeId);
    writeSnapshot(snapshot);

    log(`Rating: ${snapshot.rating ?? "n/a"} from ${snapshot.userRatingCount ?? 0} reviews`);
    log(`Wrote ${snapshot.reviews.length} review card(s) to src/data/googleReviews.json`);
  } catch (error) {
    warn(error instanceof Error ? error.message : String(error));
    warn("Keeping the existing snapshot; the deploy continues.");
    if (!readSnapshot()) {
      writeSnapshot(EMPTY_SNAPSHOT);
    }
  }
}

await main();
