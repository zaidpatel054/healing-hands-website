# Healing Hands Website — Agent Instructions

## Project Identity
- Project: Healing Hands Multispeciality Hospital
- Location: Vijayapura, Karnataka, India
- Repository: https://github.com/zaidpatel054/healing-hands-website
- Production branch: master
- Frontend application: ./frontend
- Original assets: ./assets-originals

## Shared Knowledge
Read the relevant shared project documentation before making changes:
- knowledge/AGENTS.md
- knowledge/PROJECT_CONTEXT.md
- knowledge/BRAND_GUIDELINES.md
- knowledge/SERVICES.md
- knowledge/MEDICAL_CONTENT_STANDARDS.md

Also consult relevant website, SEO, marketing, and video-production documentation when applicable.

## Technology Stack
- React 19
- TypeScript
- Vite 7
- React Router 7
- Tailwind CSS 4
- TanStack Query
- Zustand
- React Hook Form

## Working Principles
- Extend the existing application; do not rebuild it.
- Inspect existing components and conventions before changing code.
- Preserve English and Kannada language support.
- Preserve responsive layouts and existing SEO functionality.
- Reuse existing components, approved assets, and design conventions.
- Follow the hospital brand colours:
  - Navy: #0A3B7D
  - Green: #2F9E4D
- Keep code maintainable, accessible, and production-ready.
- Update relevant project documentation when decisions or architecture change.

## Medical Content Safety
- Never invent medical claims, qualifications, statistics, or treatment outcomes.
- Do not guarantee treatment results.
- Clinical content must be reviewed by the hospital's qualified clinician before publication.
- Never expose patient-identifiable information.

## Production Deployment Safety
- The master branch is connected to automatic Cloudflare deployment.
- NEVER commit or push directly to master without explicit user authorization.
- Create a feature branch for changes.
- Never force-push.
- Do not trigger production deployment without explicit authorization.
- Do not expose secrets, credentials, environment variables, or API keys.

## Completion Report
After each task, report:
1. What changed.
2. Files created or modified.
3. Important implementation decisions.
4. Validation performed and results.
5. Any remaining risks or follow-up work.
