import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Hash the exact bytes of a certificate with SHA-256.
 *
 * The 0x-prefixed 32-byte result can be passed to a Solidity bytes32 parameter.
 * Hash the original file bytes; do not convert the document to text first.
 */
export function hashCertificateBytes(fileBytes: Uint8Array): `0x${string}` {
  const digest = createHash("sha256")
    .update(fileBytes)
    .digest("hex");

  return `0x${digest}`;
}

/**
 * Read a certificate from disk and hash its exact bytes.
 * Returns the digest and byte count so callers can report what was hashed.
 */
export function hashCertificateFile(filePath: string): {
  hash: `0x${string}`;
  fileSize: number;
} {
  const fileBytes = readFileSync(filePath);

  if (fileBytes.length === 0) {
    throw new Error("Certificate file is empty");
  }

  return {
    hash: hashCertificateBytes(fileBytes),
    fileSize: fileBytes.length,
  };
}
