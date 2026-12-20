import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
process.env.ALLOWED_ORIGINS = 'https://example.test';
const { default: app } = await import('../dist/backend/src/app.js');
let server, base;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server.close(resolve)));
function upload(bytes, field = 'certificate') {
  const data = new FormData();
  data.append(field, new Blob([bytes], { type: 'application/pdf' }), 'test.pdf');
  return fetch(`${base}/api/certificates/hash`, { method: 'POST', body: data });
}
test('health endpoint and unknown route', async () => {
  assert.equal((await fetch(`${base}/health`)).status, 200);
  assert.equal((await fetch(`${base}/missing`)).status, 404);
});
test('PDF upload returns exact SHA-256 and no storage', async () => {
  const bytes = Buffer.from('%PDF-1.7\nTest fixture\n%%EOF');
  const response = await upload(bytes);
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.hash, `0x${createHash('sha256').update(bytes).digest('hex')}`);
  assert.equal(data.fileSizeBytes, bytes.length);
  assert.equal(data.stored, false);
});
test('reject missing certificate', async () => {
  assert.equal((await fetch(`${base}/api/certificates/hash`, {method:'POST'})).status, 400);
});
test('reject spoofed PDF', async () => {
  assert.equal((await upload('not a PDF')).status, 415);
});
test('reject unexpected multipart field', async () => {
  assert.equal((await upload('%PDF-', 'wrong')).status, 400);
});
test('reject oversized file', async () => {
  assert.equal((await upload(Buffer.alloc(4*1024*1024+1))).status, 413);
});
test('return JSON for malformed JSON', async () => {
  const response = await fetch(`${base}/api/certificates/hash`, {method:'POST', headers:{'content-type':'application/json'}, body:'{'});
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, 'Invalid JSON body.');
});
test('CORS grants only configured browser origins', async () => {
  const allowed = await fetch(`${base}/health`, {headers:{origin:'https://example.test'}});
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://example.test');
  const other = await fetch(`${base}/health`, {headers:{origin:'https://other.test'}});
  assert.equal(other.headers.get('access-control-allow-origin'), null);
  const preflight = await fetch(`${base}/api/certificates/hash`, {method:'OPTIONS', headers:{origin:'https://example.test'}});
  assert.equal(preflight.status, 204);
});
