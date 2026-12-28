const assert = require('node:assert/strict');
const { buildICS, parseICS, buildCSV, buildMarkdown } = require('../src/export-formats');

const task = {
  id: 'abc-123',
  title: 'Тест; задача, с запятой',
  date: '2026-05-20',
  time: '10:30',
  note: 'Заметка\nвторая строка',
  recurrence: 'everyN',
  recurrenceInterval: 3,
  tags: ['работа', 'важное'],
  done: false,
  important: true
};
const noDate = { id: 'nodate', title: 'Без даты', date: null };

const ics = buildICS([task, noDate], new Date('2026-05-01T00:00:00Z'));
assert.ok(ics.includes('BEGIN:VCALENDAR'));
assert.ok(ics.includes('BEGIN:VEVENT'));
assert.ok(ics.includes('RRULE:FREQ=DAILY;INTERVAL=3'));
assert.ok(ics.includes('CATEGORIES:работа,важное'));
assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 1);

const parsed = parseICS(ics);
assert.equal(parsed.length, 1);
assert.equal(parsed[0].id, 'abc-123');
assert.equal(parsed[0].title, task.title);
assert.equal(parsed[0].date, '2026-05-20');
assert.equal(parsed[0].time, '10:30');
assert.deepEqual(parsed[0].tags, ['работа', 'важное']);
assert.equal(parsed[0].recurrence, 'everyN');
assert.equal(parsed[0].recurrenceInterval, 3);
assert.ok(parsed[0].note.includes('вторая строка'));

const dateOnly = parseICS(
  [
    'BEGIN:VCALENDAR',
    'BEGIN:VEVENT',
    'UID:x@test',
    'SUMMARY:День',
    'DTSTART;VALUE=DATE:20260521',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n')
);
assert.equal(dateOnly.length, 1);
assert.equal(dateOnly[0].date, '2026-05-21');
assert.equal(dateOnly[0].time, null);

const csv = buildCSV([task]);
assert.ok(csv.startsWith('\uFEFFid,title,date'));
assert.ok(csv.includes('"Тест; задача, с запятой"'));
assert.ok(csv.includes('"Заметка\nвторая строка"'));

const md = buildMarkdown([task, noDate]);
assert.ok(md.includes('| Статус | Задача |'));
assert.ok(md.includes('#работа'));
assert.ok(md.includes('| Активно | Без даты |'));

console.log('export-formats tests OK');
