# Changelog

## 2026-12-20

- Replace placeholder npm test command with Hardhat and HTTP regression suites.
- Fix local deployment demo's unregistered-college revert; use the shared SHA-256 utility and prevent demo scripts from running against public networks.
- Add a deployment-only TrustChain Ignition module.
- Split Express application from listener for serverless reuse; bind standalone server to configurable HOST/PORT and handle shutdown.
- Add JSON error responses, explicit CORS allowlist, health route tests, and a 4 MiB upload limit suitable for Vercel.
- Add upload demo, Vercel configuration, backend lockfile, GitHub CI, environment templates, and API/deployment documentation.
- Correct stale repository metadata and separate backend and generated contract typecheck scopes.
