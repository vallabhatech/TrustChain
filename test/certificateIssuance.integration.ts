import { expect } from "chai";
import { network } from "hardhat";
import { hashCertificateBytes } from "../src/utils/certificateHash.js";

async function deployTrustChainWithCollege() {
  const { ethers } = await network.create();
  const [owner, college] = await ethers.getSigners();

  const trustChain = await ethers.deployContract("TrustChain");
  await trustChain.waitForDeployment();

  await trustChain.registerCollege(
    college.address,
    "CVR College of Engineering"
  );

  return { trustChain, college };
}

describe("TrustChain SHA-256 certificate integration", function () {
  it("should issue and verify a certificate using its SHA-256 file hash", async function () {
    const { trustChain, college } = await deployTrustChainWithCollege();
    const certificateBytes = Buffer.from(
      "TrustChain sample certificate document",
      "utf8"
    );
    const certificateHash = hashCertificateBytes(certificateBytes);

    await trustChain.connect(college).issueCertificate(certificateHash);

    expect(await trustChain.verifyCertificate(certificateHash)).to.equal(true);

    const record = await trustChain.certificates(certificateHash);
    expect(record.issuedBy).to.equal(college.address);
  });

  it("should not verify a modified document as the originally issued certificate", async function () {
    const { trustChain, college } = await deployTrustChainWithCollege();
    const originalBytes = Buffer.from("certificate-original", "utf8");
    const modifiedBytes = Buffer.from("certificate-modified", "utf8");
    const originalHash = hashCertificateBytes(originalBytes);
    const modifiedHash = hashCertificateBytes(modifiedBytes);

    await trustChain.connect(college).issueCertificate(originalHash);

    expect(await trustChain.verifyCertificate(originalHash)).to.equal(true);
    expect(await trustChain.verifyCertificate(modifiedHash)).to.equal(false);
  });

  it("should reject verification after the SHA-256 certificate is revoked", async function () {
    const { trustChain, college } = await deployTrustChainWithCollege();
    const certificateHash = hashCertificateBytes(
      Buffer.from("certificate-to-revoke", "utf8")
    );

    await trustChain.connect(college).issueCertificate(certificateHash);
    expect(await trustChain.verifyCertificate(certificateHash)).to.equal(true);

    await trustChain.connect(college).revokeCertificate(certificateHash);

    expect(await trustChain.verifyCertificate(certificateHash)).to.equal(false);
  });
});
