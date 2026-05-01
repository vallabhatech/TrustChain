
import { network } from "hardhat";

async function main() {
  // Connect to the selected Hardhat network
  const { ethers } = await network.create();

  // Deploy TrustChain
  console.log("\nDeploying TrustChain...");

  const trustChain = await ethers.deployContract("TrustChain");

  await trustChain.waitForDeployment();

  const address = await trustChain.getAddress();

  console.log("Contract deployed:", address);

  // Create a sample certificate hash
  const certificateId = "TC-2026-001";

  const certificateHash = ethers.keccak256(
    ethers.toUtf8Bytes(certificateId)
  );

  console.log("\nCertificate ID:", certificateId);
  console.log("Certificate Hash:", certificateHash);

  // Issue certificate
  console.log("\nIssuing certificate...");

  const issueTx = await trustChain.issueCertificate(certificateHash);
  await issueTx.wait();

  console.log("Certificate issued successfully!");

  // Verify certificate
  console.log("\nVerifying certificate...");

  const isValid = await trustChain.verifyCertificate(certificateHash);

  console.log("Certificate Valid:", isValid);

  // Retrieve certificate details
  const record = await trustChain.certificates(certificateHash);

  console.log("\nCertificate Details:");
  console.log("Hash:", record.certificateHash);
  console.log("Issued At:", record.issuedAt.toString());
  console.log("Revoked:", record.revoked);

  console.log("\nTrustChain demonstration completed!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
