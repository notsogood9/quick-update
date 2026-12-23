import { spawn } from 'node:child_process';
import { once } from 'node:events';
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3101'], { env: process.env, stdio: ['ignore', 'pipe', 'pipe'] });
let output = '';
server.stdout.on('data', data => { output += data; }); server.stderr.on('data', data => { output += data; });
try {
  const limit = Date.now() + 20000;
  while (!output.includes('Ready')) {
    if (server.exitCode !== null || Date.now() > limit) throw new Error(`Server did not start: ${output}`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  const test = spawn(process.execPath, ['scripts/verify-site.mjs'], { env: { ...process.env, TEST_BASE_URL: 'http://127.0.0.1:3101' }, stdio: 'inherit' });
  const [code] = await once(test, 'exit');
  process.exitCode = code || 0;
} catch (error) { console.error(error); process.exitCode = 1; }
finally { server.kill('SIGTERM'); }
