# TcXeroApp

A commercial Excel add-in for working with Xero accounting data.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the design and
[ROADMAP.md](ROADMAP.md) for implementation progress.

## Prerequisites

- Windows with Excel desktop installed.
- Git for Windows; these commands use Git Bash.
- Node.js matching [.node-version](.node-version), with npm.
- Docker Desktop running Linux containers.
- Available ports: 3000 (add-in), 3001 (API), 5432 (PostgreSQL).

Run commands from the repository root.

## First setup

Install dependencies and create the API environment file:

```bash
npm ci
if [ ! -e apps/api/.env ]; then
  cp apps/api/.env.example apps/api/.env
fi
```

The example sets development mode and API address `127.0.0.1:3001`,
matching the add-in's development proxy.

Create the database administrator password once. Skip this command if
`secrets/postgres-admin-password.txt` already exists:

```bash
mkdir -p secrets
node -e "require('node:fs').writeFileSync('secrets/postgres-admin-password.txt', require('node:crypto').randomBytes(32).toString('hex'), { flag: 'wx', mode: 0o600 })"
```

The password is not printed, and existing files cannot be overwritten.
Both `secrets/` and the API `.env` are excluded from Git. Replacing the
password file does not change an existing database's password.

Install and verify the localhost development certificate:

```bash
npx --no-install office-addin-dev-certs install
npx --no-install office-addin-dev-certs verify
```

Accept the expected certificate trust prompt from the Office tooling.

## Start development

Start PostgreSQL:

```bash
docker compose -f infrastructure/compose.yaml up -d --wait --wait-timeout 60
docker compose -f infrastructure/compose.yaml ps
```

In one terminal, start the API:

```bash
npm run dev --workspace=apps/api
```

In another terminal, start the add-in:

```bash
npm start
```

This starts the HTTPS development server and sideloads the add-in into Excel.
Accept an expected localhost loopback prompt if Office tooling requests it.

Open `https://localhost:3000/api/health/live` in a browser.
Expect `{"status":"ok"}` without a certificate warning. This checks the API
through the HTTPS proxy; it does not check database connectivity.

The frontend reloads on source changes. After API changes, stop it with
Ctrl+C and rerun its development command. After shared-package changes,
run `npm run build --workspace=shared` and restart the API.

## Validate changes

```bash
npm run check
docker compose -f infrastructure/compose.yaml config --quiet
npm audit --package-lock-only --omit=dev --audit-level=low &&
  npx --no-install audit-ci --config audit-ci.jsonc
```

`npm run check` runs formatting, linting, type checks, unit tests,
both application builds and Office manifest validation.
Manifest validation requires internet access.

Production dependency auditing has no exceptions. Approved development
exceptions and their expiry dates are recorded in
[audit-ci.jsonc](audit-ci.jsonc).

CI also scans Git history for secrets. Live Excel and database checks
remain manual.

## Stop development

Stop add-in debugging:

```bash
npm stop
```

Press Ctrl+C in the API terminal, then stop PostgreSQL:

```bash
docker compose -f infrastructure/compose.yaml down
```

The named database volume is preserved. Adding `--volumes` would delete it.

## Current implementation

The repository contains the generated Excel UI, shared API contracts,
API environment validation and liveness endpoint, local PostgreSQL,
automated checks and CI.

Prisma and API database connectivity are not implemented yet.
The API will receive a restricted database login before connecting.
Authentication, Xero integration and organisation access are future work.
