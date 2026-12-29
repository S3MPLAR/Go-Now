export const DEFAULT_REMINDER_TIME: string;
export const RECURRENCES: Set<string>;
export const MAX_TAGS: number;
export const MAX_TAG_LENGTH: number;
export const MAX_SNOOZE_MINUTES: number;

export function pad(value: number): string;
export function toDateString(dt: Date): string;
export function todayString(now?: Date): string;
export function isDateString(value: unknown): value is string;
export function isTimeString(value: unknown): value is string;
export function normalizeInterval(value: unknown): number;
export function normalizeRecurrenceDay(value: unknown, date: unknown): number | null;
export function nextRecurrenceDate(
  dateStr: string,
  recurrence: string,
  interval?: unknown,
  anchorDay?: unknown
): string;
export function buildNextOccurrence(
  task: Record<string, any>,
  options?: { now?: Date; today?: string; idFactory?: () => string }
): Record<string, any> | null;
export function sanitizeTags(value: unknown): string[];
export function normalizeNewTask(
  input: Record<string, any>,
  options?: { now?: Date; idFactory?: () => string }
): Record<string, any>;
export function applyTaskUpdate(
  task: Record<string, any>,
  input: Record<string, any>,
  options?: { now?: Date }
): { scheduleChanged: boolean; tagsChanged: boolean };
export function applyTaskCompletion(
  tasks: Record<string, any>[],
  task: Record<string, any> | null,
  done: boolean,
  options?: { now?: Date; today?: string; idFactory?: () => string }
): {
  changed: boolean;
  task: Record<string, any> | null;
  spawned: Record<string, any> | null;
  discarded: Record<string, any> | null;
};
