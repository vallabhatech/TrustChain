# TrustChain — LLM Project Context & Development Handoff

> **Purpose:** This document is the source of truth for handing the TrustChain project to another LLM or coding assistant. Read it before suggesting changes or writing code.
>
> **Last known status:** 8 November 2026  
> **Project directory shown in terminal:** `E:\trustchain`  
> **Status confidence:** Based only on the conversation and terminal output captured in the source notes. Anything not explicitly confirmed is marked as pending or unverified.

---

## 1. Project at a glance

**Project name:** TrustChain  
**Project type:** Ethereum / Web3 full-stack application  
**Core idea:** Decentralized academic certificate issuance and verification  
**Primary purpose:** Make it easier for recruiters or other verifiers to check whether an academic certificate is authentic, without relying on a manual email or phone call to the issuing college.

TrustChain is intended to be a real, portfolio-quality software product rather than a minimal blockchain demo. It combines smart contracts, a web application, wallet integration, certificate file handling, and a QR-based verification flow.

### Problem being addressed

Fake or altered educational certificates are difficult to detect reliably. Traditional verification can require contacting the issuing institution and waiting for a response.

### Proposed solution

1. An authorized college administrator creates or uploads a certificate.
2. The application calculates a cryptographic hash of the certificate.
3. The certificate file is kept off-chain in protected storage.
4. The certificate hash and relevant verification metadata are registered in an Ethereum smart contract.
5. The student can view the certificate and share a verification URL or QR code.
6. A recruiter/verifier opens the verification page and checks the supplied certificate against the on-chain record.
7. If the document is altered, its calculated hash will differ from the registered hash.
8. An authorized issuer can revoke a certificate; a revoked certificate must no longer verify as valid.

**Important distinction:** The blockchain record is intended to prove that a document matches a registered hash and has not been revoked. It does not independently prove that the college's original claim was truthful. Trust in the issuer and secure issuer authorization remain essential.

---

## 2. Why this project was selected

The project was selected as a strong Ethereum/Web3 portfolio project because it combines:

- Solidity and smart-contract development.
- Ethereum test-network deployment.
- Full-stack application development.
- Wallet integration.
- Cryptographic hashing and document verification.
- Role-based workflows for college administrators, students, and recruiters.
- Automated smart-contract testing.
- A demonstrable product that can be shown on GitHub, a portfolio, and a resume.

The original discussion considered five possible project directions:

1. **TrustChain — Decentralized Certificate Verification** (selected).
2. SkillChain — on-chain developer reputation.
3. DAO — decentralized campus governance.
4. ChainEscrow — decentralized freelance payments.
5. GreenLedger — blockchain carbon-credit tracking.

TrustChain was selected as the main project.

---

## 3. Users and product workflows

The intended product has three main user groups.

### 3.1 College administrator / issuer

Expected responsibilities:

- Access an authorized college/admin dashboard.
- Issue a certificate for a student.
- Upload or register the certificate document.
- Trigger document hashing and on-chain registration.
- View issued certificates and transaction information.
- Revoke a certificate when required.

**Current implementation status:** The initial smart contract has one owner who can issue and revoke certificates. A complete college-admin authentication and multi-college authorization system has not yet been implemented or confirmed.

### 3.2 Student

Expected responsibilities:

- Access a student dashboard.
- View certificates issued to them.
- Open or download an authorized certificate.
- Share a certificate verification link or QR code.

**Current implementation status:** Planned; no student dashboard has been confirmed as implemented.

### 3.3 Recruiter / verifier

Expected responsibilities:

- Scan a QR code or open a verification URL.
- View the certificate's verification result.
- Check whether the certificate hash exists and whether it has been revoked.
- Verify that the presented document matches the registered document hash.

**Current implementation status:** Planned; no recruiter portal or QR verification flow has been confirmed as implemented.

---

## 4. Intended technology stack

| Layer | Selected / proposed technology | Purpose | Status |
|---|---|---|---|
| Smart contracts | Solidity | Certificate registration, verification and revocation | Initial contract written; compilation confirmed |
| Blockchain | Ethereum Sepolia | Public test-network deployment | Configured in Hardhat; deployment not confirmed |
| Local development network | Hardhat 3 simulated network (`hardhatMainnet`) | Local contract execution and testing | Configured |
| Development framework | Hardhat 3 | Compile, test and deploy contracts | Initialized and compiling |
| Contract library | OpenZeppelin Contracts | Access-control primitives (`Ownable`) | Contract imports `Ownable`; dependency installation should be checked |
| Frontend | Next.js | Admin, student and recruiter interfaces | Planned |
| Backend | Node.js | Application APIs and integration logic | Planned |
| Blockchain client | Ethers.js | Connect application/scripts to Ethereum | Hardhat Mocha/Ethers plugin selected |
| File storage | IPFS was proposed | Off-chain certificate storage | Planned; storage/security design not finalized |
| Wallet | MetaMask | Wallet connection and transaction signing | Planned |
| Testing | Hardhat 3 + Mocha + Ethers.js | Contract tests | Test file was created/adapted; passing TrustChain tests not confirmed |
| QR | QR-code generation library/service (not selected) | Shareable verification entry point | Planned |
| Hosting | Vercel was proposed for live demo | Host web application | Planned |

Do not assume every item in this table is installed or implemented. The status column is authoritative.

---

## 5. Architecture

### 5.1 Intended high-level architecture

```text
                    ┌──────────────────────────┐
                    │       Web Frontend       │
                    │         Next.js          │
                    │                          │
                    │  Admin | Student |       │
                    │  Recruiter / Verifier    │
                    └────────────┬─────────────┘
                                 │
                                 │ API / Ethers.js
                                 ▼
                    ┌──────────────────────────┐
                    │       Node.js Layer      │
                    │                          │
                    │ Application logic,       │
                    │ hashing, access checks,  │
                    │ storage coordination    │
                    └───────┬──────────┬───────┘
                            │          │
                 File data  │          │ Hash + metadata
                            ▼          ▼
                ┌────────────────┐  ┌──────────────────┐
                │ Protected      │  │ Ethereum         │
                │ off-chain      │  │ Smart Contract   │
                │ storage        │  │ TrustChain.sol   │
                │ (IPFS / other) │  │                  │
                └────────────────┘  └──────────────────┘
```

### 5.2 Certificate issuance flow

1. An authorized issuer submits certificate data/document.
2. The backend validates the request and issuer permissions.
3. The backend calculates a cryptographic digest of the exact document bytes.
4. The original file is stored off-chain using a suitable access-control and privacy model.
5. The certificate hash is sent to the TrustChain contract.
6. The contract records the hash and issue timestamp and emits an issuance event.
7. The application stores the necessary mapping between the student/certificate record and its protected file reference.
8. The student receives access to the certificate and its verification link/QR code.

### 5.3 Verification flow

1. A verifier opens the QR code or verification URL.
2. The application obtains the certificate file or receives the presented file, depending on the final design.
3. It calculates the hash using the same canonical hashing process used at issuance.
4. It queries the smart contract for the hash.
5. It checks whether the record exists and has not been revoked.
6. It displays a clear result, ideally including issuer, issue date, and transaction reference where safe and available.

### 5.4 Revocation flow

1. An authorized issuer requests revocation.
2. The application verifies that the issuer is allowed to revoke the certificate.
3. The contract marks the certificate as revoked.
4. A revocation event is emitted.
5. Future verification checks return invalid/revoked.

**Design issue to resolve:** The initial contract has one owner. A real multi-college product needs an explicit issuer/organization authorization model, and must prevent one institution from revoking another institution's certificates.

---

## 6. Smart contract currently designed

**File:** `contracts/TrustChain.sol`  
**Language:** Solidity  
**Pragma:** `^0.8.24`  
**Observed compiler version:** `0.8.34`  
**Dependency:** `@openzeppelin/contracts/access/Ownable.sol`

### 6.1 Current contract source from the conversation

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

contract TrustChain is Ownable {

    struct Certificate {
        bytes32 certificateHash;
        uint256 issuedAt;
        bool revoked;
    }

    mapping(bytes32 => Certificate) public certificates;

    event CertificateIssued(
        bytes32 indexed certificateHash,
        uint256 issuedAt
    );

    event CertificateRevoked(
        bytes32 indexed certificateHash
    );

    constructor() Ownable(msg.sender) {}

    function issueCertificate(
        bytes32 _certificateHash
    ) external onlyOwner {

        require(
            _certificateHash != bytes32(0),
            "Invalid certificate hash"
        );

        require(
            certificates[_certificateHash].issuedAt == 0,
            "Certificate already exists"
        );

        certificates[_certificateHash] = Certificate({
            certificateHash: _certificateHash,
            issuedAt: block.timestamp,
            revoked: false
        });

        emit CertificateIssued(
            _certificateHash,
            block.timestamp
        );
    }

    function revokeCertificate(
        bytes32 _certificateHash
    ) external onlyOwner {

        require(
            certificates[_certificateHash].issuedAt != 0,
            "Certificate does not exist"
        );

        require(
            !certificates[_certificateHash].revoked,
            "Already revoked"
        );

        certificates[_certificateHash].revoked = true;

        emit CertificateRevoked(_certificateHash);
    }

    function verifyCertificate(
        bytes32 _certificateHash
    ) external view returns (bool) {

        Certificate memory cert =
            certificates[_certificateHash];

        return (
            cert.issuedAt != 0 &&
            !cert.revoked
        );
    }
}
```

### 6.2 Contract behavior

| Solidity element | Meaning in this contract |
|---|---|
| `contract TrustChain` | Defines the smart contract |
| `struct Certificate` | Groups certificate hash, issue timestamp and revocation state |
| `mapping(bytes32 => Certificate)` | Stores certificate records indexed by hash |
| `onlyOwner` | Restricts issuance and revocation to the contract owner |
| `constructor() Ownable(msg.sender)` | Sets the deployer as owner using the OpenZeppelin Ownable constructor |
| `issueCertificate()` | Registers a new nonzero hash if it has not already been registered |
| `revokeCertificate()` | Marks an existing, non-revoked certificate as revoked |
| `verifyCertificate()` | Returns true only if a record exists and is not revoked |
| `CertificateIssued` | Logs a certificate issuance event |
| `CertificateRevoked` | Logs a revocation event |
| `block.timestamp` | Records the block timestamp at issuance |
| `external view` | Reads state without modifying it |

### 6.3 Current contract limitations

This is an initial prototype, not a production-ready credential system.

- Only one owner can issue and revoke certificates.
- There is no multi-college/organization model yet.
- There is no student ownership or student-to-certificate relationship on-chain.
- There is no certificate metadata model beyond the hash and timestamp.
- There is no explicit issuer identity stored in each certificate record.
- There is no role-based authorization beyond `Ownable`.
- There is no batch issuance.
- There is no explicit re-issuance or superseding-certificate workflow.
- The contract stores no document file, which is intentional.
- No production security audit has been performed.

Before production, review access control, issuer lifecycle, event design, duplicate/reissue behavior, privacy, and upgrade/migration strategy. Do not silently change the current contract or deployment assumptions; discuss significant design changes first.

---

## 7. Development environment and project setup

### 7.1 Local environment evidenced in the conversation

- Operating system / terminal: Windows PowerShell.
- Project directory: `E:\trustchain`.
- Editor: VS Code was used in the instructions; actual editor selection was not explicitly confirmed.
- Node.js: user selected the setup path that proceeded to Hardhat initialization; exact Node version not provided.
- Hardhat: **Hardhat 3**.
- Project template selected: **TypeScript project using Mocha and Ethers.js**.
- Solidity compiler: `0.8.34`.
- EVM target shown by compiler: `osaka`.

### 7.2 Initial folder layout proposed

```text
trustchain/
├── contracts/
│   └── TrustChain.sol
├── scripts/
├── test/
├── README.md
└── .gitignore
```

Hardhat initialization created additional files, including configuration and sample project files. The exact complete current tree was not supplied.

### 7.3 Initial setup commands

```powershell
mkdir trustchain
cd trustchain

git init

mkdir contracts
mkdir scripts
mkdir test

npm init -y
npm install --save-dev hardhat
npx hardhat --init
```

The user selected the **TypeScript + Mocha + Ethers.js** project option.

OpenZeppelin was then requested:

```powershell
npm install @openzeppelin/contracts
```

**Note:** The conversation does not include the final `package.json` or `npm ls --depth=0` output. Verify installed dependencies rather than assuming the installation state.

---

## 8. Hardhat 3 configuration

The user supplied the following `hardhat.config.ts` configuration:

```typescript
import hardhatToolboxMochaEthersPlugin from "@nomicfoundation/hardhat-toolbox-mocha-ethers";
import { configVariable, defineConfig } from "hardhat/config";

export default defineConfig({
  plugins: [hardhatToolboxMochaEthersPlugin],
  solidity: {
    profiles: {
      default: {
        version: "0.8.34",
      },
      production: {
        version: "0.8.34",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: configVariable("SEPOLIA_RPC_URL"),
      accounts: [configVariable("SEPOLIA_PRIVATE_KEY")],
    },
  },
});
```

### 8.1 Important configuration facts

- The project uses the Hardhat 3 plugin `@nomicfoundation/hardhat-toolbox-mocha-ethers`.
- `hardhatMainnet` is an in-process simulated L1 network (`edr-simulated`), not an external RPC endpoint.
- `hardhatOp` is an in-process simulated OP-chain network.
- `sepolia` is configured as an HTTP network.
- Sepolia RPC URL and private key are read through Hardhat configuration variables:
  - `SEPOLIA_RPC_URL`
  - `SEPOLIA_PRIVATE_KEY`
- The production Solidity profile enables the optimizer with 200 runs.
- The supplied configuration did not require adding a localhost network for the proposed simulated-network deployment flow.

**Do not confuse this with Hardhat 2.** Avoid giving Hardhat 2 configuration, plugin, test, or deployment instructions unless the project is deliberately migrated.

**Secrets:** Never ask the user to paste a real private key into chat or commit it to Git. Use Hardhat's supported configuration-variable/secret mechanism and keep secrets out of source control. Use a dedicated test wallet for Sepolia.

---

## 9. Testing history and current test status

### 9.1 First test attempt

A test file was initially proposed at:

`test/TrustChain.ts`

The first version imported:

```typescript
import { expect } from "chai";
import { ethers } from "hardhat";
import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
```

This was based on an older Hardhat toolbox-style setup and did not match the selected Hardhat 3 plugin setup.

The user ran:

```powershell
npx hardhat test
```

Observed output included:

```text
No contracts to compile

Running Solidity tests

  contracts/Counter.t.sol:CounterTest
    ✔ test_InitialValue()
    ✔ test_IncByZero()
    ✔ testFuzz_Inc(uint8) (runs: 256)

Running Mocha tests

An unexpected error occurred:

Error [ERR_MODULE_NOT_FOUND]:
Cannot find package '@nomicfoundation/hardhat-toolbox'
imported from E:\trustchain\test\TrustChain.ts
```

**Diagnosis:** The TrustChain test imported a package that was not present and did not match the Hardhat 3 plugin selected by the user. This was a test-framework/dependency mismatch, not a Solidity compilation failure.

### 9.2 Hardhat 3-compatible test approach provided

The test was then adapted to use the selected Hardhat 3 pattern:

```typescript
import { expect } from "chai";
import { network } from "hardhat";

async function deployTrustChain() {
  const { ethers } = await network.connect();

  const [owner, otherAccount] = await ethers.getSigners();

  const TrustChain = await ethers.getContractFactory("TrustChain");
  const trustChain = await TrustChain.deploy();

  await trustChain.waitForDeployment();

  return { ethers, trustChain, owner, otherAccount };
}

async function expectRevert(action: Promise<unknown>) {
  let reverted = false;

  try {
    await action;
  } catch {
    reverted = true;
  }

  expect(reverted).to.equal(true);
}

describe("TrustChain", function () {

  it("Should issue a certificate", async function () {
    const { ethers, trustChain } = await deployTrustChain();

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("certificate-001")
    );

    await trustChain.issueCertificate(hash);

    expect(await trustChain.verifyCertificate(hash)).to.equal(true);
  });

  it("Should reject duplicate certificates", async function () {
    const { ethers, trustChain } = await deployTrustChain();

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("certificate-001")
    );

    await trustChain.issueCertificate(hash);

    await expectRevert(
      trustChain.issueCertificate(hash)
    );
  });

  it("Should reject unauthorized issuance", async function () {
    const { ethers, trustChain, otherAccount } =
      await deployTrustChain();

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("certificate-002")
    );

    await expectRevert(
      trustChain.connect(otherAccount).issueCertificate(hash)
    );
  });

  it("Should revoke a certificate", async function () {
    const { ethers, trustChain } = await deployTrustChain();

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("certificate-003")
    );

    await trustChain.issueCertificate(hash);
    await trustChain.revokeCertificate(hash);

    expect(await trustChain.verifyCertificate(hash)).to.equal(false);
  });

});
```

### 9.3 Intended test coverage

| Test | Expected result |
|---|---|
| Issue a valid certificate | Transaction succeeds; verification returns `true` |
| Issue the same hash twice | Second issuance reverts |
| Issue from a non-owner account | Transaction reverts |
| Revoke an existing certificate | Transaction succeeds; verification returns `false` |

### 9.4 Critical test-status clarification

The conversation does **not** contain a successful run of the four TrustChain Mocha tests after the adapted code was provided.

The only confirmed test output is that the sample Solidity `Counter.t.sol` tests passed. The TrustChain test file was adapted, but its successful execution remains **unverified**.

The Solidity compiler output did confirm:

```text
Compiled 1 Solidity file with solc 0.8.34 (evm target: osaka)
```

A later test run showed:

```text
No contracts to compile
```

That means Hardhat did not need to recompile at that point; it does not mean the TrustChain tests passed.

**Next testing action:** Run `npx hardhat test` with the adapted Hardhat 3 test file. If it fails, inspect the exact error and the installed plugin/package versions. Do not install the older `@nomicfoundation/hardhat-toolbox` just to silence the original import error.

**Potential test-quality improvement:** The current `expectRevert` helper accepts any thrown error. Once the suite runs, improve assertions to check the intended revert reason/custom error where the installed Hardhat 3 matcher setup supports it. Also add tests for zero hash, revoking an unknown hash, and revoking an already-revoked hash.

---

## 10. Compilation status

The user supplied this compiler output:

```text
Compiled 1 Solidity file with solc 0.8.34 (evm target: osaka)
```

This confirms that at least one Solidity compilation succeeded in the project.

A later test command reported:

```text
No contracts to compile
```

This is consistent with Hardhat having no changed Solidity sources to recompile.

**Confirmed:** Solidity compilation succeeded.  
**Not confirmed:** All TrustChain tests passed.

---

## 11. Deployment work and exact next step

The next phase is local deployment to the configured Hardhat simulated network.

### 11.1 Deployment script provided

**Target file:** `scripts/deploy.ts`

```typescript
import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  const trustChain = await ethers.deployContract("TrustChain");

  await trustChain.waitForDeployment();

  console.log("TrustChain deployed!");
  console.log("Address:", await trustChain.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

### 11.2 Deployment command provided

```powershell
npx hardhat run scripts/deploy.ts --network hardhatMainnet
```

### 11.3 Expected result

The script should print a successful deployment message and a contract address similar in shape to:

```text
TrustChain deployed!
Address: 0x...
```

The address above is only an example format. **No actual TrustChain contract address has been provided in the conversation.**

### 11.4 Current deployment status

- Deployment script: provided in the conversation; whether it has been saved to disk is not confirmed.
- Local deployment: not confirmed.
- Contract address: not yet supplied.
- Certificate issuance against a deployed contract: not yet confirmed.
- On-chain verification: not yet confirmed.
- Sepolia deployment: explicitly deferred until local interaction is tested.

### 11.5 Immediate next action

1. Ensure the adapted TrustChain tests run successfully.
2. Save the deployment script as `scripts/deploy.ts` if it is not already present.
3. Run the local deployment command above.
4. Capture the complete terminal output and deployed address.
5. Do not move to Sepolia yet.
6. Next, create a small local interaction script to issue a test certificate and verify it against the deployed contract.

**Important local-network detail:** The `hardhatMainnet` network is simulated. A deployment to it is for local development/testing and should not be treated as a persistent public deployment. A new simulated run may have a different state/address.

---

## 12. Roadmap and feature status

The following roadmap combines the original plan with the actual progress visible in the conversation.

| Phase | Work | Status |
|---|---|---|
| 1 | Choose project concept and define TrustChain | Completed |
| 2 | Initialize project and select Hardhat 3 TypeScript + Mocha + Ethers.js | Completed |
| 3 | Write initial `TrustChain.sol` | Completed in conversation |
| 4 | Compile Solidity contract | Compilation confirmed |
| 5 | Create/adapt TrustChain unit tests | Test code provided; passing run unverified |
| 6 | Deploy to local Hardhat simulated network | Next; not confirmed |
| 7 | Interact with local contract | Pending |
| 8 | Issue and verify a sample certificate locally | Pending |
| 9 | Improve contract authorization for multiple colleges | Pending |
| 10 | Deploy contract to Ethereum Sepolia | Pending; do only after local validation |
| 11 | Verify deployed contract source on an explorer | Pending |
| 12 | Integrate MetaMask wallet connection | Pending |
| 13 | Build Node.js backend and APIs | Pending |
| 14 | Design protected certificate storage | Pending |
| 15 | Build college/admin dashboard | Pending |
| 16 | Build student dashboard | Pending |
| 17 | Build recruiter verification portal | Pending |
| 18 | Add certificate hashing and file verification end-to-end | Pending |
| 19 | Generate QR verification links | Pending |
| 20 | Display transaction history and verification evidence | Pending |
| 21 | Add broader automated tests and security review | Pending |
| 22 | Write complete README and architecture documentation | Pending |
| 23 | Deploy frontend/live demo (Vercel was proposed) | Pending |

### Suggested milestone order

Do not build all dashboards before proving the contract workflow. Recommended order:

1. Make the contract tests pass.
2. Deploy locally.
3. Issue, query and revoke a sample hash locally.
4. Improve the contract's issuer authorization design.
5. Add robust contract tests.
6. Deploy to Sepolia using a dedicated test wallet and protected secrets.
7. Verify the deployed contract and test real wallet interaction.
8. Build backend hashing/storage and application APIs.
9. Build the frontend roles and QR flow.
10. Complete documentation, demo and security review.

---

## 13. Security, privacy and engineering requirements

These points are important to the product's credibility. Keep them visible in future design decisions.

### 13.1 Never put private certificate documents directly on a public blockchain

A blockchain is not a private file-storage system. Do not put student documents, personal data, or sensitive certificate contents in contract storage or public transaction data.

### 13.2 Be careful with IPFS

The original design proposed IPFS for certificate storage, but public IPFS content can be accessible to others. A content hash is not access control.

Possible safer approaches to evaluate:

- Encrypt the document before storing it.
- Keep encryption keys separate from public storage.
- Use authenticated/protected storage where appropriate.
- Store only the minimum required hash/reference on-chain.
- Define who can retrieve and decrypt a certificate.
- Consider whether a public content identifier could expose sensitive information.

Do not claim that a document is private merely because it is stored on IPFS.

### 13.3 Hash exact file bytes consistently

Issuance and verification must use the same hashing algorithm and byte representation. If the file is re-exported, recompressed, or otherwise changed, its hash may change even if it looks visually identical.

The implementation must define:

- Which file bytes are hashed.
- Which algorithm is used (the original discussion mentioned SHA-256).
- How the resulting digest is converted to the contract's `bytes32` format.
- Whether the application hashes the original file or a canonicalized representation.
- How file replacement/reissuance is handled.

The initial test code uses `ethers.keccak256(ethers.toUtf8Bytes("certificate-001"))` to generate a sample `bytes32` hash. That is a test value, not yet the final document-hashing implementation. Do not mix SHA-256 and Keccak-256 without a deliberate conversion/design.

### 13.4 Issuer authorization is fundamental

The initial `onlyOwner` model is only suitable for a first prototype. A real product needs:

- A trusted process for registering colleges/issuers.
- Issuer-specific permissions.
- A way to revoke or suspend issuer privileges.
- Rules that prevent one college from controlling another college's certificates.
- Auditable issuer actions.
- A clear process for lost or compromised issuer wallets.

### 13.5 Keep secrets out of Git

- Never commit private keys, seed phrases, API secrets, or production credentials.
- Do not paste real private keys into chat.
- Use environment/configuration secrets.
- Keep `.env` and other secret files out of version control.
- Use a dedicated wallet with test funds only for Sepolia.

### 13.6 Test negative cases

In addition to the original four tests, consider:

- Zero hash rejected.
- Unknown certificate cannot be revoked.
- Already-revoked certificate cannot be revoked again.
- Non-owner cannot revoke.
- Existing certificate remains valid until revoked.
- Revoked certificate remains invalid.
- Correct events are emitted.
- Issuer authorization works for multiple institutions after that feature is introduced.

### 13.7 Do not overstate verification

A valid hash match means the presented bytes match a registered record and the record is not revoked. It does not guarantee that the original issuer was legitimate or that the claims in the certificate are factually correct. The platform's issuer onboarding and governance model must address that trust problem.

---

## 14. Product quality goals

The original project guidance set the following goals for a strong portfolio release:

- Well-tested Solidity contracts.
- Sepolia testnet deployment.
- Verified contract source on a block explorer.
- Wallet integration.
- Certificate issuance and revocation.
- Transaction history.
- Clean, professional frontend.
- Separate admin, student and recruiter workflows.
- QR-based verification.
- Architecture diagram.
- Detailed README and setup instructions.
- Live demo hosted on Vercel, if suitable.

The original rough estimate was **2–3 weeks for a solid MVP**, depending on available time. Treat this as an initial estimate, not a commitment or verified schedule.

---

## 15. Interaction and guidance preferences for the coding assistant

When another LLM continues this project, it should follow these working rules:

1. **Continue from the actual state.** Do not restart the project or recreate files that already exist.
2. **Respect Hardhat 3.** The selected setup is TypeScript + Mocha + Ethers.js with `@nomicfoundation/hardhat-toolbox-mocha-ethers`.
3. **Avoid Hardhat 2 instructions** unless a migration is explicitly chosen.
4. **One milestone at a time.** Explain the objective, provide exact file paths and code, then give the command to run.
5. **Do not assume success.** Ask for terminal output when a step has not been verified.
6. **Preserve working configuration.** Do not rewrite `hardhat.config.ts` or add dependencies without a concrete reason.
7. **Explain the code.** The user wants to learn Solidity, Ethereum, smart contracts and wallet integration, not blindly paste code.
8. **Be precise about status.** Distinguish “code provided,” “file created,” “compiled,” “tests passed,” and “deployed.”
9. **Protect secrets.** Never request private keys or seed phrases in chat.
10. **Do not deploy to Sepolia prematurely.** First prove the local contract flow.
11. **Do not call the product production-ready** until authorization, privacy, tests and security have been properly addressed.
12. **Keep the project portfolio-worthy.** Favor a complete, demonstrable workflow over adding disconnected features.

---

## 16. Exact handoff: what the next LLM should do

The next assistant should start with this state:

> We are building TrustChain, an Ethereum-based academic certificate verification platform. The project is in `E:\trustchain`. It uses Hardhat 3, TypeScript, Mocha, Ethers.js and the `@nomicfoundation/hardhat-toolbox-mocha-ethers` plugin. `hardhat.config.ts` has `hardhatMainnet` and `hardhatOp` simulated networks and a Sepolia HTTP network using `SEPOLIA_RPC_URL` and `SEPOLIA_PRIVATE_KEY` configuration variables. The initial `contracts/TrustChain.sol` contract uses OpenZeppelin `Ownable`, stores certificate hashes and timestamps, and supports owner-only issuance/revocation plus read-only verification. Solidity compilation with solc 0.8.34 succeeded. The first test attempt failed because it imported the wrong, unavailable older toolbox package. A Hardhat 3-compatible test implementation was then provided, but a successful TrustChain test run has not yet been shown. A `scripts/deploy.ts` script and the command `npx hardhat run scripts/deploy.ts --network hardhatMainnet` were provided, but local deployment and a contract address have not yet been confirmed. Sepolia deployment is intentionally on hold until local tests and local interaction work.

**First task:** Ask the user to run `npx hardhat test` with the adapted `test/TrustChain.ts` and share the complete output. If it passes, proceed to local deployment using the existing `hardhatMainnet` configuration. If it fails, diagnose the exact Hardhat 3/plugin/TypeScript issue without switching to Hardhat 2 or installing the old toolbox by default.

### Current checkpoint

- [x] TrustChain concept selected.
- [x] Hardhat 3 TypeScript + Mocha + Ethers.js project initialized.
- [x] Initial Solidity contract written in the conversation.
- [x] Solidity compilation succeeded.
- [x] Hardhat 3-compatible test code supplied.
- [ ] TrustChain tests confirmed passing.
- [ ] Local deployment confirmed.
- [ ] Contract address recorded.
- [ ] Local issue/verify/revoke interaction confirmed.
- [ ] Sepolia deployment.
- [ ] Backend, storage and frontend.

---

## 17. Known unknowns — do not invent these

The conversation did not provide the following information. Ask for it only when it becomes necessary:

- GitHub repository URL or whether the project has been pushed.
- Current full folder/file tree.
- Exact `package.json` and installed dependency versions.
- Exact contents of `contracts/TrustChain.sol` on disk (the conversation contains the proposed source).
- Whether `test/TrustChain.ts` on disk contains the adapted version.
- Whether `scripts/deploy.ts` has been saved.
- Whether the latest TrustChain test run passes.
- Whether local deployment has succeeded.
- Any deployed contract address.
- Sepolia wallet address or transaction hash.
- Whether OpenZeppelin installation completed.
- Node.js and npm versions.
- Whether a frontend or backend has been created.
- Final certificate storage provider/design.
- Final choice between SHA-256 and Keccak-256 for document hashing.
- Final QR-code implementation.
- Final issuer/college onboarding and authorization model.

Never fabricate a repository, deployment, transaction, contract address, test result, feature completion, or user action.

---

## 18. Source and confidence note

This handoff was prepared from the user's supplied conversation text about selecting and building TrustChain. It preserves the project decisions, supplied contract/configuration snippets, observed compiler/test output, and the latest stated next step.

When the conversation contains an instruction or code snippet but no proof that it was executed, this document labels it as **provided**, **planned**, or **unverified** rather than **completed**.

---

## Latest verified update — 8 November 2026

## Latest verified update — 8 November 2026

> This section is the newest authoritative status and supersedes any older pending/unverified statements in the historical handoff sections above. Older sections are retained as project history.

### Current repository and workflow

- GitHub repository: `vallabhatech/mahi`, branch: `main`.
- Local project path reported by the user: `E:\\trustchain`.
- Toolchain: Hardhat 3, TypeScript, Mocha, Ethers.js, Solidity compiler 0.8.34, OpenZeppelin Contracts 5.x.
- User's working rule: update this context document during every TrustChain milestone. Do not wait for the user to request it. Keep the document as the durable source of truth and distinguish committed code from user-verified local execution.
- Work in small milestones. Do not deploy publicly, alter secrets, or make unrelated repository changes without explicit approval.

### Confirmed current implementation

| File | Current purpose | Status |
|---|---|---|
| `contracts/TrustChain.sol` | Multi-college issuer registration, certificate issuance, issuer-only revocation, verification | Present in GitHub; user reports local deployment and tests successful |
| `test/TrustChain.ts` | Multi-college contract tests | User-confirmed passing |
| `scripts/deploy.ts` | Local deployment demonstration | User-confirmed successful on `hardhatMainnet` |
| `scripts/hashCertificate.ts` | Reads sample PDF and prints SHA-256 digest | User-confirmed successful |
| `src/utils/certificateHash.ts` | Reusable SHA-256 hash utility over exact file bytes | Committed to main |
| `test/certificateHash.ts` | SHA-256 utility unit tests | User-confirmed passing |
| `test/certificateIssuance.integration.ts` | Contract + SHA-256 integration tests for issuance, tamper detection and revocation | Committed to main; local test result pending at time of this update |

### SHA-256 implementation

The utility `src/utils/certificateHash.ts` exports `hashCertificateBytes(fileBytes: Uint8Array)`, which uses Node.js `node:crypto` SHA-256 and returns a 0x-prefixed 64-hex-character digest (32 bytes), suitable for Solidity's `bytes32` parameter.

The sample script `scripts/hashCertificate.ts` reads:
`certificates/sample-certificate.pdf`

User-confirmed terminal output:

```text
Certificate: certificates/sample-certificate.pdf
File Size: 264583 bytes
SHA-256 Hash: 0x4590bd6470e991d14356ad8988b50b59ccbc6ee213061a6e2bd339a9ae480235
```

The user confirmed that this output matched the earlier run for the same exact PDF bytes. The PDF itself is local; do not assume it is committed to GitHub.

### Confirmed test history

The user ran `npx hardhat test` after pulling the SHA-256 utility and test commit. Exact summary:

```text
12 passing (264ms)

15 passing (3 solidity, 12 mocha)
```

Breakdown:
- 3 Solidity Counter tests.
- 2 existing Counter Mocha tests.
- 6 TrustChain multi-college Mocha tests.
- 4 SHA-256 utility Mocha tests.

All 15 passed in the user's local environment.

### Confirmed local deployment

The user ran:

```powershell
npx hardhat run scripts/deploy.ts --network hardhatMainnet
```

Observed output included:
- Contract deployed at `0x5FbDB2315678afecb367f032d93F642f64180aa3`.
- Demo certificate ID: `TC-2026-001`.
- Issuance succeeded.
- Verification returned `true`.
- Certificate details were printed and `Revoked: false`.

This is a simulated Hardhat network deployment, not a persistent Sepolia/public deployment. The local address is ephemeral and must not be presented as a public contract address.

### GitHub commits made during SHA-256 milestone

These commits were created directly on `main`:

| Commit | Change |
|---|---|
| `40076eb31d51d9a4b565f914ea7a3aa6624efb44` | Add reusable SHA-256 certificate hashing utility |
| `26167f9f1e0941e129f730db0b238bfa94bb3a0a` | Add SHA-256 utility tests |
| `1c0217ec7739392bc0980ef6d04d2218eb017712` | Refactor hash script to reuse the utility |
| `5907d0845eb8c5c111bf3b6706e8d7e96b8d4ddc` | Add SHA-256/TrustChain integration tests |

The user pulled and locally verified the first three changes, including all 15 tests and the PDF hashing script. The integration test file was committed afterward; its local test run has not yet been reported.

### New integration tests committed; local verification pending

File: `test/certificateIssuance.integration.ts`

It contains three tests:
1. Hash sample document bytes with SHA-256, issue the digest through a registered college, and verify the certificate.
2. Confirm a modified document has a different digest and does not verify against the original on-chain record.
3. Confirm a SHA-256 certificate becomes invalid after the issuing college revokes it.

The tests use in-memory sample bytes, not the user's actual PDF. The real PDF hashing script was separately verified.

**Next exact user action:**

```powershell
git pull origin main
npx hardhat test
```

Expected result if all tests pass: 15 Mocha tests + 3 Solidity tests = 18 total. Ask the user to share the complete output. Do not claim these three integration tests passed until their local output confirms it.

### Current milestone tracker

- [x] TrustChain concept and Hardhat 3 project setup.
- [x] Multi-college TrustChain contract present.
- [x] Solidity compilation confirmed.
- [x] Local Hardhat simulated deployment and demo issue/verify confirmed by user.
- [x] Multi-college TrustChain tests: 6 passing.
- [x] SHA-256 utility implemented and committed.
- [x] SHA-256 unit tests: 4 passing.
- [x] Real sample PDF hashing verified locally; digest recorded above.
- [x] SHA-256 integration tests added and committed.
- [ ] User pulls and verifies the 3 new integration tests (expected total: 18).
- [ ] Connect actual PDF file bytes to an end-to-end issuance flow.
- [ ] Design backend API and issuer wallet/signing boundary.
- [ ] Decide secure off-chain document storage and metadata persistence.
- [ ] Add verification API/workflow for uploaded/presented files.
- [ ] Add further contract edge-case tests and improve revert assertions.
- [ ] Sepolia deployment (not yet done; wait for explicit readiness/approval).
- [ ] Frontend, wallet UX, student/recruiter workflows and QR flow.

### Important architecture note for the next milestone

The SHA-256 utility is currently a reusable local Node.js function and a test helper. It is not yet an upload API, database, storage service, or complete backend. The next milestone should connect actual PDF bytes to the already-working hash utility and contract flow in a small, testable step. Keep documents off-chain. Do not place student personal information or certificate contents on a public blockchain. Before building a backend that signs transactions, decide whether issuance is signed directly by the college's wallet (recommended trust boundary) or by a backend-held issuer key; never store a college private key casually in application code.

**End of latest verified update.**




## Latest verified update — 8 November 2026 (integration tests)

> This is the newest verification record. It supersedes the earlier note above that the three SHA-256 integration tests were still pending.

### User-confirmed local test result

The user pulled the latest changes and ran:

```powershell
npx hardhat test
```

The terminal output ended with:

```text
15 passing (301ms)

18 passing (3 solidity, 15 mocha)
```

**Result: all 18 tests passed locally.**

Breakdown:
- 3 Solidity Counter tests.
- 2 existing Counter Mocha tests.
- 6 TrustChain multi-college Mocha tests.
- 4 SHA-256 utility Mocha tests.
- 3 TrustChain SHA-256 issuance integration tests.

The three integration tests confirmed:
1. A SHA-256 digest can be issued by a registered college and verified.
2. A modified document produces a different digest and does not verify as the originally issued certificate.
3. Revoking a SHA-256 certificate makes subsequent verification fail.

The command reported `No contracts to compile`, which is consistent with no Solidity source changes being needed for this test run. The test run is user-confirmed; it does not constitute a production security audit or a public-network deployment.

### Milestone status

- [x] SHA-256 utility unit tests verified.
- [x] SHA-256 + TrustChain issuance/verification/tamper/revocation integration tests verified.
- [x] Full local suite: 18 passing (3 Solidity, 15 Mocha).

### Next milestone

Connect actual PDF file bytes—not just in-memory test bytes—to a local issuance/verification workflow. Keep this as a small milestone: read a PDF, hash its exact bytes with the existing utility, issue that hash through the existing authorized college flow, and verify the same file. Add tests for the file-to-hash boundary. Do not begin public Sepolia deployment or introduce a backend-held private key as part of this step.



## Latest implementation update — 8 November 2026 (local PDF issuance workflow)

> This section records the next implementation milestone. The code has been committed to main, but the user has not yet run the new PDF-to-contract command or the expanded test suite. Do not describe this milestone as locally verified until the user shares the terminal output.

### What changed

| File | Change | Status |
|---|---|---|
| src/utils/certificateHash.ts | Added hashCertificateFile(filePath), which reads exact file bytes, rejects an empty file, and returns { hash, fileSize }; existing byte-level SHA-256 helper remains | Committed |
| test/certificateHash.ts | Added disk-backed PDF-like byte hashing test and empty-file rejection test | Committed; local run pending |
| scripts/issuePdfCertificate.ts | Added an end-to-end local demo: read PDF, calculate SHA-256, deploy TrustChain to a local simulated chain, register a demo college signer, issue the digest, and verify it | Committed; local run pending |

### How to run after pulling

    git pull origin main
    npx hardhat test
    npx hardhat run scripts/issuePdfCertificate.ts --network hardhatMainnet

The issuance script defaults to certificates/sample-certificate.pdf, the sample path used by the earlier local hashing script. It also accepts a file path as its first script argument when invoked through the Hardhat runner, if needed.

### Expected test count

The previous verified baseline was 18 total tests (3 Solidity + 15 Mocha). Two new file-boundary tests were added, so the expected total is 20 passing (3 Solidity, 17 Mocha). This is an expectation, not a confirmed result.

### What the local PDF demo does

1. Reads the PDF as binary bytes (does not convert it to text).
2. Computes SHA-256 and formats it as a bytes32-compatible 0x-prefixed 64-hex-character value.
3. Starts a fresh local Hardhat simulated network connection.
4. Deploys the current TrustChain contract.
5. Registers a local demo college account.
6. Issues the PDF digest from that registered college account.
7. Queries the contract and confirms the same digest is valid.

The script uses only Hardhat's local test accounts. It does not require a real private key, external RPC, IPFS, backend, or public deployment. The local contract address and chain state are temporary.

### Commits for this milestone

- a33ac79eda189ef94b958d21e115d7df04137a87 — add file-path SHA-256 helper.
- c17df51a6849663fdc583aa5db262b02e7cc8f9f — initial disk-file test update (superseded by the corrected test below).
- 1b932b37025df3d8c9a8c285ad26cb982fa5ad0e — add local PDF issuance demo.
- bce251036cee3164e6a1c9271f03de85481e9434 — tidy local demo.
- 5617569d9d9ae1a11a104bc85b7e0d7da514480c — initial PDF test newline adjustment (superseded by corrected test below).
- ff064e5cc22788aad61a6c5af43d9be3c7b027c3 — correct output newline escapes in demo.
- b9b0e347bd8d2d088516132c9cbdaf0a322f0c6d — finalize disk-file hashing tests.

### Next verification checkpoint

Ask the user to run the three commands above and share the complete output. Confirm:
- all 20 tests pass;
- the PDF script prints the expected file path, byte count, SHA-256 digest, local contract address, college wallet, transaction hash, and Certificate Valid: true.

Only after this succeeds should the next milestone consider a persistent verification workflow. Keep file contents off-chain and do not move to Sepolia or backend-held signing keys without explicit design discussion and approval.



## Bug fix — 8 November 2026 (Hardhat 3 script arguments)

The user ran the PDF issuance script and it attempted to open E:\trustchain\run. Root cause: the script read process.argv[2], but Hardhat 3 places its own CLI arguments there (including the run command). It was incorrect to interpret that value as a user-supplied PDF path.

### Fix committed

- File: scripts/issuePdfCertificate.ts
- Commit: 8d46a6597f33d151dfc2377bdb24b1c65c3bc2f9
- The script no longer reads process.argv for the PDF path.
- It now reads process.env.CERTIFICATE_PATH when provided; otherwise it uses certificates/sample-certificate.pdf.
- It checks that the resolved file exists and gives a clearer error if it does not.

### Updated run instructions

Default sample file:

    git pull origin main
    npx hardhat run scripts/issuePdfCertificate.ts --network hardhatMainnet

Custom PDF path in PowerShell:

    $env:CERTIFICATE_PATH = "certificates\sample-certificate.pdf"
    npx hardhat run scripts/issuePdfCertificate.ts --network hardhatMainnet

Replace the environment variable value with the actual PDF path. Clear it after the run if desired:

    Remove-Item Env:CERTIFICATE_PATH

### Verification status

The fix is committed and the context file is updated. The user must still pull and run the script. Do not mark the PDF-to-blockchain workflow as locally verified until successful terminal output is received.

**End of TrustChain project context.**


## User-verified milestone — 8 November 2026 (actual PDF → SHA-256 → local blockchain issuance)

The user ran the corrected command successfully:

```powershell
npx hardhat run scripts/issuePdfCertificate.ts --network hardhatMainnet
```

### Confirmed terminal result

- PDF read from: `E:\\trustchain\\certificates\\sample-certificate.pdf`
- File size: `264583` bytes.
- SHA-256: `0x4590bd6470e991d14356ad8988b50b59ccbc6ee213061a6e2bd339a9ae480235`
- Local simulated TrustChain contract: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- Demo college wallet: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
- Issuance transaction: `0x8dff559884b7146b5abbb13655c40782450449d7bb26b264e1170944fa1f5292`
- Contract verification of the same PDF hash: `Certificate Valid: true`
- Issuer returned by the contract: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
- Revoked: `false`
- Script ended with: `PDF-to-blockchain demonstration completed successfully.`

**Status: the actual on-disk PDF → SHA-256 → college-authorized issuance → on-chain verification workflow is now user-confirmed working on the local Hardhat simulated network.** This is stronger than the earlier in-memory integration tests because the script reads the actual PDF bytes from disk.

### Important scope limitation

The deployment is ephemeral and local to the Hardhat simulated network. The contract address and transaction hash above are useful as a local run record only; they are not a public Ethereum/Sepolia deployment and will not be persistent across fresh local runs. The PDF remains off-chain.

### Updated milestone tracker

- [x] Read the actual PDF file as binary bytes.
- [x] Calculate SHA-256 over the exact PDF bytes.
- [x] Register the demo college on the local simulated contract.
- [x] Issue the PDF hash through the registered college account.
- [x] Verify the same PDF hash successfully on-chain.
- [x] Confirm the certificate is not revoked.
- [ ] Run the expanded test suite and confirm the expected 20 total tests (3 Solidity + 17 Mocha). The prior 18-test suite is confirmed; the two new disk-file tests are not yet confirmed by a user test run.
- [ ] Design the persistent backend and college wallet/signing boundary.
- [ ] Decide secure off-chain document storage and metadata persistence.
- [ ] Build a repeatable verification workflow for uploaded/presented files.
- [ ] Sepolia deployment (not done; requires explicit readiness and approval).
- [ ] Frontend, student/recruiter workflows and QR verification.

### Next recommended action

Run:

```powershell
npx hardhat test
```

Share the full output to verify the two new file-hashing tests and close the test checkpoint. Do not begin public deployment as part of this step.


## User-verified milestone — 8 November 2026 (expanded test suite)

The user confirmed that the expanded test suite passed after the local PDF issuance workflow was implemented.

Command run:

```powershell
npx hardhat test
```

User confirmation: **all tests passed**.

The expected suite at this checkpoint is 20 total tests:
- 3 Solidity Counter tests.
- 17 Mocha tests, including the two new disk-file hashing tests.

The user did not provide the exact terminal summary in this message, so record the pass confirmation without inventing an exact timing or output line. The earlier 18-test run had an exact user-provided summary; this new confirmation closes the expanded-suite checkpoint.

### Updated verified status

- [x] Actual PDF read from disk and hashed using SHA-256.
- [x] PDF hash issued through a registered demo college on local simulated TrustChain.
- [x] Same PDF hash verified on-chain; valid and not revoked.
- [x] Expanded Hardhat test suite confirmed passing by the user (expected 20 tests).
- [ ] Design persistent backend and college wallet/signing boundary.
- [ ] Decide secure off-chain document storage and metadata persistence.
- [ ] Build a repeatable verification workflow for uploaded/presented files.
- [ ] Sepolia deployment (not done; requires explicit readiness and approval).
- [ ] Frontend, student/recruiter workflows and QR verification.

### Next recommended milestone

Move from the local script demonstration toward a backend/API design, but first define the trust boundary: the college should ideally sign issuance transactions with its own wallet, while the backend handles validation, file hashing, storage coordination, and metadata. Keep certificate files and student personal information off-chain. Do not introduce backend-held issuer private keys or deploy publicly without an explicit design decision and user approval.


## Backend foundation — 8 November 2026 (first API scaffold committed; local verification pending)

The user approved moving to the backend foundation after the actual-PDF issuance workflow and expanded test suite passed.

### Architecture decisions for the first backend milestone

- Keep the backend inside the existing repository as a separate `backend/` package. This preserves the Hardhat project at the repository root and avoids mixing backend runtime dependencies into the smart-contract toolchain.
- Use Express 5 + TypeScript for the initial HTTP API.
- Reuse the existing SHA-256 helper at `src/utils/certificateHash.ts`; do not create a second hashing implementation.
- First API milestone is deliberately stateless: receive a PDF in memory, validate its PDF signature, hash the exact bytes, return the SHA-256 digest and file size, and discard the uploaded bytes.
- Upload limit: 10 MiB, one file per request.
- No database, permanent file storage, authentication, wallet signing, or blockchain transaction is implemented in this scaffold yet.
- The backend must not hold a college's private key. The intended trust boundary is that the authorized college wallet signs issuance transactions; the backend can validate requests, hash files, coordinate storage and persist non-sensitive metadata.
- Student personal information and certificate files must remain off-chain.

### Files committed to main

| File | Purpose | Status |
|---|---|---|
| `backend/package.json` | Isolated backend package with Express, Multer, TypeScript, and TSX scripts | Committed; install/build pending |
| `backend/tsconfig.json` | TypeScript NodeNext configuration that includes the shared hash utility | Committed; build pending |
| `backend/src/server.ts` | Express server, JSON middleware, health endpoint, certificate router, JSON 404 | Committed; run pending |
| `backend/src/routes/certificates.ts` | In-memory PDF upload endpoint; checks PDF magic signature; hashes bytes using the shared SHA-256 helper | Committed; run pending |
| `backend/.env.example` | Documents optional PORT setting | Committed |
| `.gitignore` | Ignores backend node_modules, build output and local .env | Committed |

### Initial API contract

**Health check**

`GET /health`

Expected response:

```json
{
  "status": "ok",
  "service": "trustchain-backend"
}
```

**Hash uploaded PDF**

`POST /api/certificates/hash`

- Content type: `multipart/form-data`
- File field: `certificate`
- Maximum file size: 10 MiB
- The route checks the leading `%PDF-` signature. MIME type and filename alone are not trusted.
- File bytes are held in memory only; nothing is written to disk or external storage.

Successful response shape:

```json
{
  "algorithm": "SHA-256",
  "hash": "0x...",
  "fileSizeBytes": 12345,
  "stored": false,
  "message": "PDF hashed successfully. The file was processed in memory and not stored."
}
```

Invalid/missing files return a JSON error response. The endpoint does not issue a blockchain transaction.

### Run locally after pulling

From PowerShell:

```powershell
cd E:\\trustchain
git pull origin main
cd backend
npm install
npm run dev
```

The API should listen at `http://127.0.0.1:4000` by default.

Test health in another PowerShell window:

```powershell
Invoke-RestMethod http://127.0.0.1:4000/health
```

Test PDF hashing (replace the path if needed):

```powershell
curl.exe -X POST -F "certificate=@..\\certificates\\sample-certificate.pdf;type=application/pdf" http://127.0.0.1:4000/api/certificates/hash
```

Expected hash for the currently verified sample PDF is:

`0x4590bd6470e991d14356ad8988b50b59ccbc6ee213061a6e2bd339a9ae480235`

Also run the TypeScript build from the `backend` directory:

```powershell
npm run build
```

### Verification status and next checkpoint

The scaffold is committed to GitHub, but it has not been installed, built, or run in the user's local environment yet. Do not claim the API works until the user shares the output of `npm run build`, the health check, and the PDF hash request.

After local verification, the next backend milestone should add persistent metadata and storage design only after selecting a database and file-storage provider. Authentication and college onboarding should be designed before exposing issuer operations. Never add a backend-held college private key.
