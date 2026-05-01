
import { expect } from "chai";
import { network } from "hardhat";

async function deployFixture() {
  const { ethers } = await network.create();

  const [owner, college1, college2, student] =
    await ethers.getSigners();

  const TrustChain = await ethers.getContractFactory("TrustChain");
  const trustChain = await TrustChain.deploy();

  await trustChain.waitForDeployment();

  return {
    ethers,
    trustChain,
    owner,
    college1,
    college2,
    student
  };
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

describe("TrustChain - Multi College System", function () {

  it("Should allow owner to register a college", async function () {
    const { trustChain, college1 } = await deployFixture();

    await trustChain.registerCollege(
      college1.address,
      "CVR College of Engineering"
    );

    const college = await trustChain.colleges(college1.address);

    expect(college.isRegistered).to.equal(true);
    expect(college.name).to.equal("CVR College of Engineering");
  });

  it("Should prevent non-owner from registering a college", async function () {
    const { trustChain, college1, student } = await deployFixture();

    await expectRevert(
      trustChain.connect(student).registerCollege(
        college1.address,
        "Unauthorized College"
      )
    );
  });

  it("Should allow registered college to issue certificates", async function () {
    const { ethers, trustChain, college1 } = await deployFixture();

    await trustChain.registerCollege(
      college1.address,
      "CVR College of Engineering"
    );

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("TC-2026-001")
    );

    await trustChain.connect(college1).issueCertificate(hash);

    expect(await trustChain.verifyCertificate(hash)).to.equal(true);

    const record = await trustChain.certificates(hash);

    expect(record.issuedBy).to.equal(college1.address);
  });

  it("Should prevent unregistered accounts from issuing certificates", async function () {
    const { ethers, trustChain, student } = await deployFixture();

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("TC-2026-002")
    );

    await expectRevert(
      trustChain.connect(student).issueCertificate(hash)
    );
  });

  it("Should allow only issuing college to revoke certificate", async function () {
    const { ethers, trustChain, college1, college2 } =
      await deployFixture();

    await trustChain.registerCollege(
      college1.address,
      "College One"
    );

    await trustChain.registerCollege(
      college2.address,
      "College Two"
    );

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("TC-2026-003")
    );

    await trustChain.connect(college1).issueCertificate(hash);

    await expectRevert(
      trustChain.connect(college2).revokeCertificate(hash)
    );

    await trustChain.connect(college1).revokeCertificate(hash);

    expect(await trustChain.verifyCertificate(hash)).to.equal(false);
  });

  it("Should reject verification of revoked certificates", async function () {
    const { ethers, trustChain, college1 } = await deployFixture();

    await trustChain.registerCollege(
      college1.address,
      "CVR College of Engineering"
    );

    const hash = ethers.keccak256(
      ethers.toUtf8Bytes("TC-2026-004")
    );

    await trustChain.connect(college1).issueCertificate(hash);

    await trustChain.connect(college1).revokeCertificate(hash);

    expect(await trustChain.verifyCertificate(hash)).to.equal(false);
  });

});
