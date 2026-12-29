const fs = require('node:fs');
const path = require('node:path');

function sleepSync(ms) {
  try {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  } catch {
    // ignore
  }
}

function isOwnerAlive(lockPath) {
  try {
    const raw = fs.readFileSync(lockPath, 'utf8');
    const info = JSON.parse(raw);
    if (Number.isInteger(info.pid) && info.pid > 0) {
      try {
        process.kill(info.pid, 0);
        return true;
      } catch (err) {
        return err && err.code === 'EPERM';
      }
    }
  } catch {
    // malformed or unreadable lock: fall back to age
  }
  try {
    const stat = fs.statSync(lockPath);
    return Date.now() - stat.mtimeMs < 10000;
  } catch {
    return false;
  }
}

function acquireStoreLock(dir, timeoutMs = 2000) {
  const lockPath = path.join(dir, 'store.lock');
  const deadline = Date.now() + Math.max(0, timeoutMs);
  let staleAttempts = 0;
  for (;;) {
    try {
      const fd = fs.openSync(lockPath, 'wx');
      try {
        fs.writeSync(fd, JSON.stringify({ pid: process.pid, at: new Date().toISOString() }));
      } finally {
        fs.closeSync(fd);
      }
      return lockPath;
    } catch (err) {
      if (!err || err.code !== 'EEXIST') return null;
    }
    if (!isOwnerAlive(lockPath)) {
      staleAttempts += 1;
      if (staleAttempts > 3) return null;
      try {
        fs.unlinkSync(lockPath);
      } catch {
        // another process may have removed or replaced it
      }
      continue;
    }
    staleAttempts = 0;
    if (Date.now() >= deadline) return null;
    sleepSync(50);
  }
}

function releaseStoreLock(lockPath) {
  if (!lockPath) return;
  try {
    fs.unlinkSync(lockPath);
  } catch {
    // ignore
  }
}

function withStoreLock(dir, fn, options = {}) {
  const timeoutMs = options.timeoutMs != null ? options.timeoutMs : 1500;
  const lock = acquireStoreLock(dir, timeoutMs);
  if (!lock) throw new Error('Go, Now! data is busy; try again');
  try {
    return fn();
  } finally {
    releaseStoreLock(lock);
  }
}

module.exports = { acquireStoreLock, releaseStoreLock, withStoreLock };
