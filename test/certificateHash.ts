import { expect } from "chai";
import { hashCertificateBytes } from "../src/utils/certificateHash.js";

describe("Certificate SHA-256 utility", function () {
  it("should match the standard SHA-256 test vector for 'abc'", function () {
    const input = Buffer.from("abc", "utf8");

    expect(hashCertificateBytes(input)).to.equal(
      "0xba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    );
  });

  it("should return a 0x-prefixed 32-byte value for Solidity bytes32", function () {
    const hash = hashCertificateBytes(
      Buffer.from("sample certificate", "utf8")
    );

    expect(hash).to.match(/^0x[0-9a-f]{64}$/);
  });

  it("should return the same hash for the same exact bytes", function () {
    const first = Buffer.from([0, 1, 2, 3, 255]);
    const second = Buffer.from([0, 1, 2, 3, 255]);

    expect(hashCertificateBytes(first)).to.equal(
      hashCertificateBytes(second)
    );
  });

  it("should return a different hash when the file bytes change", function () {
    const original = Buffer.from("certificate-v1", "utf8");
    const modified = Buffer.from("certificate-v2", "utf8");

    expect(hashCertificateBytes(original)).not.to.equal(
      hashCertificateBytes(modified)
    );
  });
});
