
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
