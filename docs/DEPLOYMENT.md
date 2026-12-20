# Deployment report — 2026-12-20

- Live URL: https://mahi-roan.vercel.app
- Health: https://mahi-roan.vercel.app/health
- Alternative production alias: https://mahi-vallabhatechs-projects.vercel.app
- Platform: Vercel; existing project `mahi`, repository `vallabhatech/TrustChain`.
- Verified release: `1e416874ac321df3cf385b552c23a61e44e9778d`, deployment `dpl_315dsWXjFrfv6RN9yqsErNriUHC3`, READY.
- GitHub CI: https://github.com/vallabhatech/TrustChain/actions/runs/50602044513 — success.
- Node runtime pinned to 22.x in project settings and package metadata.

## Root causes fixed

| Location | Exact failure / behavior | Fix |
| --- | --- | --- |
| Vercel framework setting | `sh: line 1: vite: command not found`; `Command "vite build" exited with 127` | Remove stale Vite preset; build Express and serve the static demo |
| `package.json` test script | `Error: no test specified` (exit 1) | Run Hardhat and API suites |
| `scripts/deploy.ts`, contract modifier at `contracts/TrustChain.sol:43` | `reverted with reason string 'College not registered'` | Register the demo issuer before issuance; use shared SHA-256 utility |
| `backend/src/server.ts` | Listener bound to 127.0.0.1 | Configurable HOST/PORT, default 0.0.0.0; separate reusable app |
| Backend dependency setup | No committed backend lockfile | Commit lockfile and install with npm ci |

## Validation

Local compilation and TypeScript checks passed. All 28 tests passed (3 Solidity, 17 Mocha, 8 HTTP); the local deployment/issuance/verification demo passed. GitHub CI independently passed under Node 22.

Live smoke tests on the public production alias:

| Request | Result |
| --- | --- |
| GET / | 200 |
| GET /health | 200, service status ok |
| GET /app.js and /style.css | 200 |
| POST valid PDF | 200; SHA-256 matched independently computed digest; stored=false |
| POST missing file | 400 |
| POST invalid PDF signature | 415 |
| POST unexpected field | 400 |
| POST file larger than 4 MiB | 413 |

The page was visually inspected in a browser. No application console errors were observed on page load (one unrelated browser-extension error appeared). The upload endpoint was tested over HTTP; full interactive browser upload automation was not completed. Vercel error/fatal runtime-log query returned no matching records during verification.

Production aliases are public; preview and deployment-specific URLs remain Vercel-authenticated. Git push deployment and GitHub CI operate independently, without a configured promotion gate.

## Configuration and limitations

No required application secret, database, wallet or RPC is needed for the deployed hashing API. Optional ALLOWED_ORIGINS configures cross-origin browser access. PORT/HOST apply only to the standalone server. The 4 MiB file limit fits within Vercel's function payload limit; larger requests can be rejected before the application runs.

Public-chain issuance/verification is not connected to the web API. Deploying the contract to Sepolia requires SEPOLIA_RPC_URL and a funded SEPOLIA_PRIVATE_KEY, followed by registering issuer wallets and recording the deployed contract address. Never put a private key into the browser or Git.
