import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/lib/submit-enquiry.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { submitEnquiry } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
const data = new FormData(); data.set('email', 'test@example.invalid');
const endpoint = 'https://formspree.io/f/xovgwkeq';
let calls = 0;
await submitEnquiry(endpoint, data, async (url, options) => {
  calls++; assert.equal(url, endpoint); assert.equal(options.method, 'POST'); assert.equal(options.body, data); assert.equal(options.headers.Accept, 'application/json');
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
});
assert.equal(calls, 1);
for (const [label, mock] of [
  ['validation rejection', async () => new Response('{}', { status: 422 })],
  ['service error', async () => new Response('{}', { status: 500 })],
  ['unconfirmed 200', async () => new Response('{}', { status: 200 })],
  ['error response', async () => new Response(JSON.stringify({ ok: true, errors: ['rejected'] }))],
  ['invalid response', async () => new Response('<html>Error</html>')],
  ['network failure', async () => { throw new TypeError('Network error'); }],
]) {
  await assert.rejects(() => submitEnquiry(endpoint, data, mock));
  assert.equal(data.get('email'), 'test@example.invalid');
  console.log(`PASS ${label}: no false success`);
}
await assert.rejects(() => submitEnquiry('https://example.invalid/f/test', data, async () => { throw Error('Must not be called'); }));
console.log('PASS form acknowledgement and destination validation; all requests mocked, no real enquiries sent');
