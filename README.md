# TrustChain

Certificate integrity prototype using Solidity, Hardhat 3, ethers, TypeScript and an Express PDF hashing API.

The web demo generates a SHA-256 fingerprint of a PDF. It does **not** claim that a document is authentic: public-chain issuance and verification are separate contract operations, not connected to this web API yet. Uploads are processed in memory and are not stored by the application.

**Live demo:** https://mahi-roan.vercel.app

**Health:** https://mahi-roan.vercel.app/health

## Architecture

```mermaid
flowchart TD
  Browser[Upload page] --> API[Express hashing API]
  API --> Hash[SHA-256 exact PDF bytes]
  Script[Local issuance script] --> Hash
  Script --> Contract[TrustChain contract]
  Owner[Contract owner] -->|Register college| Contract
  College[Registered college] -->|Issue or revoke| Contract
```

- `public/`: responsive upload demo, same-origin API calls.
- `backend/src/`: Express app, standalone listener, PDF route.
- `api/index.mjs`: Vercel entry point for the compiled Express app.
- `src/utils/`: SHA-256 file/byte utilities shared by API and scripts.
- `contracts/TrustChain.sol`: registered-college issuance and issuer-only revocation.
- `ignition/modules/TrustChain.ts`: deployment-only module, without demo writes.
- `test/`, `backend/test/`: contract, hashing, integration and HTTP regression tests.

## Local setup

Use Node 22.13 or later within Node 22 LTS, npm, and Git.

```sh
npm ci
npm --prefix backend ci
npm run build
npm run typecheck
npm test
npm run demo
npm start
```

API: `http://localhost:4000/health`. To serve the web page locally with Vercel routing, use `npx vercel dev`; alternatively call the standalone API with curl:

```sh
curl http://localhost:4000/health
curl -F certificate=@certificates/sample-certificate.pdf http://localhost:4000/api/certificates/hash
```

`npm run demo` uses a temporary local chain, registers a demo college, issues a SHA-256 fingerprint, and verifies it. It refuses public networks. For a PDF demo, run `npx hardhat run scripts/issuePdfCertificate.ts`; optionally set `CERTIFICATE_PATH`.

## Environment

| Variable | Default / requirement | Purpose |
| --- | --- | --- |
| `PORT` | `4000`, standalone only | Integer 1–65535 |
| `HOST` | `0.0.0.0`, standalone only | Container-accessible listener; use `127.0.0.1` for local-only access |
| `ALLOWED_ORIGINS` | Empty | Comma-separated browser origins granted CORS access; same-origin UI needs no value |
| `CERTIFICATE_PATH` | `certificates/sample-certificate.pdf` | Local PDF demonstration |
| `SEPOLIA_RPC_URL` | Required only for Sepolia | RPC connection |
| `SEPOLIA_PRIVATE_KEY` | Required only for Sepolia | Funded deployment signer; store in secret settings, never commit |

The hashing API requires no database, wallet, RPC or API key. Node does not automatically load `.env`: configure your shell/host, or use `node --env-file=backend/.env backend/dist/backend/src/server.js` after copying `backend/.env.example`. Keep secrets out of files uploaded to chat and out of Git.

## Hosting and CI/CD

The existing Vercel project is `mahi`, linked to this repository (formerly named `mahi`). The old Vite preset was incompatible with the current Node project.

`vercel.json` selects no framework, installs from `backend/package-lock.json`, compiles the backend, serves `public/`, and rewrites `/health` and `/api/*` to the Express function. Runtime: Node 22. Root directory: repository root. No production secret is required for hashing.

GitHub Actions runs contract compilation, TypeScript checks, 20 existing contract/utility/integration tests, 8 HTTP tests, and the deployment demo. Vercel's existing Git connection rebuilds pushes to the production branch. These run independently; CI success is not configured as a Vercel promotion gate. Use preview branches and verify CI before merging.

The API accepts files up to **4 MiB**, leaving multipart overhead below Vercel's 4.5 MB function request limit. Requests exceeding the platform limit can be rejected before Express runs. Files must start with `%PDF-`; this is a format-signature check, not a full PDF validator or malware scanner.

Deployment status and verified URLs: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Public-chain deployment

With an explicitly selected Sepolia RPC and funded signer configured:

```sh
npx hardhat ignition deploy ignition/modules/TrustChain.ts --network sepolia
```

Record the chain ID and contract address. The owner must register college addresses before they can issue certificates. Only the issuing college can revoke its certificates. No public-chain contract is provisioned by the web deployment. See [contract and API documentation](docs/API.md).

## Troubleshooting

- `vite: command not found`: set Vercel framework to Other/null, root to repository root, and use committed `vercel.json` commands.
- `Error: no test specified`: pull the corrected package scripts; `npm test` runs Hardhat and HTTP tests.
- `College not registered`: the owner must register the issuing wallet first; `npm run demo` now does this.
- Cannot reach a container: use `HOST=0.0.0.0` and the platform-provided `PORT`.
- 400: missing/wrong multipart field or malformed request. Use `certificate`.
- 413: file/request is too large. Limit files to 4 MiB.
- 415: missing PDF signature.
- Browser CORS: prefer same-origin hosting, or list the exact frontend origin in `ALLOWED_ORIGINS`; CORS is not authentication.
- Solidity download errors: allow Hardhat's compiler downloads; do not disable certificate checks.
