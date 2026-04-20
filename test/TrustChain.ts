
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
