# Shadcn admin dashboard

Use the existing EDP permission model and organization-scoped admin routes with a responsive shadcn sidebar, mobile sheet and workspace header. The overview should show available real reporting data, access-scoped navigation, organization selection and audit history without copying commerce demo data. Existing staff routes and application workflows retain their server-side permission checks. The scheme publishing workspace uses the existing shadcn form and card primitives while preserving draft, review and publication behavior. The dashboard UI supports English and Tamil.

Validation covers organization isolation, permissions, reporting failures, sidebar selection and responsive navigation, the scheme editor workflow, lint, TypeScript and a production build. Metrics use a stated 30-day UTC period; unavailable data must not be represented as zero. No data is seeded from the reference dashboard and no change is made to the publication status of scheme records.

## Local verification

The full web suite passed 532 tests after the shell and scheme editor update; subsequent focused dashboard, audit, sidebar and account checks passed 43 tests after the table and keyboard changes. Lint, TypeScript and production build passed. The first build stopped at the existing Next.js security upgrade warning and a retry succeeded with that warning. Browser checks exercised the desktop sidebar toggle, mobile menu and lower links, selected organization, reporting values and scheme editor. Other existing administration modules retain their existing domain-specific form components; the shared navigation and shell apply to them, but this change does not claim a complete conversion of every module form.
