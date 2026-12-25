# Portfolio

Personal portfolio website and project showcase.

## Overview

This repository contains the source for my portfolio site. It is intended to present selected software projects, technical interests, and professional background in one place.

## Technology

The project uses a TypeScript-based frontend with React and Vite. The repository also includes a server-side application and database tooling; consult the source and configuration files for the current implementation details.

## Development

### Prerequisites

- Node.js 20+
- npm

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Type-check

```bash
npm run check
```

## Configuration and secrets

Review the application configuration and database setup before running the project. Supply credentials through environment variables; never commit real credentials, database connection strings, or user data.

## Repository notes

- The application includes database tooling. Review migrations and seed scripts before executing them against any non-disposable database.
- Do not run destructive database commands against production data.
- Use synthetic data for local development and screenshots.
- Keep dependencies locked and review automated dependency updates before merging.

## Contribution

Focused bug reports and improvements are welcome. Please include reproduction steps, relevant environment details, and the tests or checks performed.

## License

The package manifest declares MIT. Confirm that all included assets, code, and third-party materials are compatible with that license before redistribution.
