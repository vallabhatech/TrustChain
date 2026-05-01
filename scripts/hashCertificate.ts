
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const filePath = "certificates/sample-certificate.pdf";

try {
  const file = readFileSync(filePath);

  const hash = createHash("sha256")
    .update(file)
    .digest("hex");

  const bytes32Hash = "0x" + hash;

  console.log("Certificate:", filePath);
  console.log("File Size:", file.length, "bytes");
  console.log("SHA-256 Hash:", bytes32Hash);

} catch (error) {
  console.error("Unable to hash certificate:", error);
  process.exitCode = 1;
}
