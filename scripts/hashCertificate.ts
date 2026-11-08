import { readFileSync } from "node:fs";
import { hashCertificateBytes } from "../src/utils/certificateHash.js";

const filePath = "certificates/sample-certificate.pdf";

try {
  const file = readFileSync(filePath);
  const bytes32Hash = hashCertificateBytes(file);

  console.log("Certificate:", filePath);
  console.log("File Size:", file.length, "bytes");
  console.log("SHA-256 Hash:", bytes32Hash);
} catch (error) {
  console.error("Unable to hash certificate:", error);
  process.exitCode = 1;
}
