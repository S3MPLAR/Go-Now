const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { acquireStoreLock, releaseStoreLock, withStoreLock } = require('../src/store-lock');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gonow-lock-'));
try {
  const held = acquireStoreLock(dir, 100);
  assert(held, 'fresh lock is acquired');

  let executed = false;
  assert.throws(
    () =>
      withStoreLock(
        dir,
        () => {
          executed = true;
        },
        { timeoutMs: 30 }
      ),
    /busy/i,
    'lock timeout refuses to run the writer'
  );
  assert.equal(executed, false, 'writer did not run without a lock');
  releaseStoreLock(held);
  assert.equal(
    withStoreLock(dir, () => 'ok', { timeoutMs: 100 }),
    'ok',
    'lock works after release'
  );

  const lockPath = path.join(dir, 'store.lock');
  fs.writeFileSync(lockPath, JSON.stringify({ pid: 99999999, at: new Date().toISOString() }), 'utf8');
  const recovered = acquireStoreLock(dir, 100);
  assert(recovered, 'stale lock with dead pid is replaced immediately');
  releaseStoreLock(recovered);

  console.log('lock tests OK');
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
