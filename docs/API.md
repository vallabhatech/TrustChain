# API and contract behavior

`GET /health` returns HTTP 200 with `{ "status": "ok", "service": "trustchain-backend" }`. This reports HTTP service availability, not blockchain connectivity.

`POST /api/certificates/hash` accepts multipart form data with one `certificate` file, at most 4 MiB. The bytes must begin with `%PDF-`. Successful responses contain:

```json
{"algorithm":"SHA-256","hash":"0x<64 lowercase hex characters>","fileSizeBytes":123,"stored":false,"message":"PDF hashed successfully. The file was processed in memory and not stored."}
```

Status codes: 400 missing file/unexpected field/malformed input; 413 size limit; 415 invalid PDF signature; 404 unknown route; 500 unexpected internal error. Error bodies contain `error`. Platform-level errors may use a different format. Only explicitly configured CORS origins receive an allow-origin header. Same-origin requests need no CORS configuration.

## TrustChain contract

- `registerCollege(address,string)`: owner-only; rejects zero and already registered addresses.
- `issueCertificate(bytes32)`: registered-college-only; rejects zero and already issued hashes; stores issuer and timestamp.
- `revokeCertificate(bytes32)`: issuing-college-only; rejects unknown and already revoked records.
- `verifyCertificate(bytes32)`: true only for an issued, non-revoked record.
- `certificates(bytes32)`: hash, issuing wallet, timestamp, revoked flag.
- Events: `CollegeRegistered`, `CertificateIssued`, `CertificateRevoked`.

Hash the exact original file bytes with SHA-256 and pass the 0x-prefixed digest as bytes32. Hashing alone proves neither ownership nor authenticity. The public HTTP API currently has no issue/verify/revoke endpoints and no blockchain connection.
