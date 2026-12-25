# Personal Portfolio

A personal portfolio website and project showcase built with React, TypeScript, and Vite. The repository also contains server-side and database tooling, so review the configuration before running it against any persistent database.

## Project overview

This repository is the source code for the portfolio application. It is intended to bring professional background, selected projects, and technical interests together in one place.

**Implementation notes based on the current manifest:**
- React 18 and TypeScript
- Vite development server and production build
- Drizzle ORM and Drizzle Kit for database schema/tooling
- Neon serverless PostgreSQL client
- Passport and local authentication dependencies
- Tailwind CSS and Radix UI components

The presence of a dependency does not by itself establish that a feature is fully wired or production-ready. Inspect the application routes and server implementation before relying on authentication, persistence, or deployment behaviour.

## Requirements

- Node.js 20 or later
- npm
- A configured database only if you intend to exercise database-backed functionality

## Local development

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/Harsha05-17/portfolio.git
cd portfolio
npm ci
```

Start the Vite development server:

```bash
npm run dev
```

Use the local URL printed by Vite.

## Quality checks and production build

```bash
npm run check
npm run build
npm run preview
```

- `npm run check` runs the TypeScript compiler.
- `npm run build` creates the production frontend bundle.
- `npm run preview` serves the built output locally for a production-like check.

## Database commands — use caution

The package scripts include:

```bash
npm run db:push
npm run db:seed
```

**Do not run `db:push` against a production or shared database without reviewing the Drizzle configuration, schema changes, and backup/rollback plan.** The configured command includes `--force`; use a disposable local database while developing. Review the seed script before running it so you understand which records it creates or changes.

## Configuration and secrets

- Inspect the source for the exact environment variable names required by the application; this README intentionally does not guess them.
- Keep credentials, session secrets, database URLs, and personal data in local environment configuration.
- Never commit real secrets or production database exports.
- Use synthetic data for local development and screenshots.
- Rotate any credential that is accidentally committed; deleting it from the latest revision does not remove it from Git history.

## Current limitations

This README documents the repository structure and declared tooling, not a security or production-readiness certification. Before deploying, verify authentication and session settings, server-side authorization, input validation, database access controls, error handling, logging, and dependency health.

## License

The package manifest declares MIT, but this repository does not currently contain a `LICENSE` file. Until a licence is added and ownership of all included materials is confirmed, do not assume the repository is formally licensed for reuse. Third-party dependencies and assets retain their own licence terms.
