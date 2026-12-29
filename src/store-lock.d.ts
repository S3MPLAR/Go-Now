export function acquireStoreLock(dir: string, timeoutMs?: number): string | null;
export function releaseStoreLock(lockPath: string | null): void;
export function withStoreLock<T>(dir: string, fn: () => T, options?: { timeoutMs?: number }): T;
