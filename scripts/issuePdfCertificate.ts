import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { network } from "hardhat";
import { hashCertificateFile } from "../src/utils/certificateHash.js";

async function main() {
  // Hardhat 3 reserves process.argv entries for its own CLI command.
  // Use CERTIFICATE_PATH for a custom file; otherwise use the project sample.
  const inputPath =
    process.env.CERTIFICATE_PATH?.trim() ||
    "certificates/sample-certificate.pdf";
  const filePath = resolve(process.cwd(), inputPath);

  if (!existsSync(filePath)) {
    throw new Error(
      "Certificate file not found: " + filePath + "\n" +
      "Place the PDF at certificates/sample-certificate.pdf or set CERTIFICATE_PATH."
    );
  }

  console.log("\nReading certificate file...");
  const { hash, fileSize } = hashCertificateFile(filePath);

  console.log("Certificate:", filePath);
  console.log("File Size:", fileSize, "bytes");
  console.log("SHA-256 Hash:", hash);

  // This command intentionally uses a fresh local simulated chain.
  const { ethers } = await network.create();
  const { chainId } = await ethers.provider.getNetwork();
  if (chainId !== 31337n) throw new Error("This PDF demonstration requires a local simulated network.");
  const [, college] = await ethers.getSigners();

  console.log("\nDeploying TrustChain to the local simulated network...");
  const trustChain = await ethers.deployContract("TrustChain");
  await trustChain.waitForDeployment();

  const contractAddress = await trustChain.getAddress();
  console.log("Contract:", contractAddress);

  console.log("\nRegistering the demo college...");
  const registerTx = await trustChain.registerCollege(
    college.address,
    "TrustChain Local Demo College"
  );
  await registerTx.wait();
  console.log("College wallet:", college.address);

  console.log("\nIssuing certificate hash...");
  const issueTx = await trustChain
    .connect(college)
    .issueCertificate(hash);
  const receipt = await issueTx.wait();

  console.log("Transaction:", receipt?.hash);
  console.log("Certificate issued.");

  console.log("\nVerifying the same PDF hash...");
  const isValid = await trustChain.verifyCertificate(hash);
  const record = await trustChain.certificates(hash);

  console.log("Certificate Valid:", isValid);
  console.log("Issued By:", record.issuedBy);
  console.log("Revoked:", record.revoked);

  if (!isValid) {
    throw new Error("Certificate verification failed after issuance");
  }

  console.log("\nPDF-to-blockchain demonstration completed successfully.");
  console.log("Note: this local simulated deployment is temporary and not public.");
}

main().catch((error) => {
  console.error("PDF certificate issuance failed:", error);
  process.exitCode = 1;
});
