import { createHash } from "node:crypto";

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
