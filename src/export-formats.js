const crypto = require('node:crypto');

function pad2(value) {
  return String(value).padStart(2, '0');
}

function addDays(dateStr, days) {
  const [year, month, day] = String(dateStr).split('-').map(Number);
  const dt = new Date(year, month - 1, day + days, 12, 0, 0, 0);
  return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
}

function dateCompact(dateStr) {
  return String(dateStr || '').replace(/-/g, '');
}

function timeCompact(timeStr) {
  return `${String(timeStr || '00:00').replace(':', '')}00`;
}

function utcStamp(date) {
  return `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`;
}

function addMinutesToTask(dateStr, timeStr, minutes) {
  const [year, month, day] = String(dateStr).split('-').map(Number);
  const [hours, mins] = String(timeStr || '00:00')
    .split(':')
    .map(Number);
  const dt = new Date(year, month - 1, day, hours || 0, mins || 0, 0, 0);
  dt.setMinutes(dt.getMinutes() + minutes);
  return {
    date: `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`,
    time: `${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`
  };
}

function escapeIcsText(value) {
  return String(value == null ? '' : value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function unescapeIcsText(value) {
  return String(value == null ? '' : value)
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\');
}

function foldIcsLine(line) {
  const text = String(line);
  if (text.length <= 73) return text;
  const parts = [];
  let rest = text;
  let first = true;
  while (rest.length) {
    const size = first ? 73 : 72;
    parts.push((first ? '' : ' ') + rest.slice(0, size));
    rest = rest.slice(size);
    first = false;
  }
  return parts.join('\r\n');
}

function recurrenceToRRule(task) {
  if (!task || task.recurrence === 'none') return '';
  if (task.recurrence === 'daily') return 'FREQ=DAILY';
  if (task.recurrence === 'weekly') return 'FREQ=WEEKLY';
  if (task.recurrence === 'monthly') return 'FREQ=MONTHLY';
  if (task.recurrence === 'weekdays') return 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR';
  if (task.recurrence === 'everyN') {
    const interval = Number(task.recurrenceInterval) || 2;
    return `FREQ=DAILY;INTERVAL=${Math.min(365, Math.max(2, Math.round(interval)))}`;
  }
  return '';
}

function buildICS(tasks, now = new Date()) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Go, Now!//Task Planner//RU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];
  for (const task of Array.isArray(tasks) ? tasks : []) {
    if (!task || !task.date || !task.title) continue;
    const end = task.time ? addMinutesToTask(task.date, task.time, 30) : null;
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:gonow-${task.id || crypto.randomUUID()}@gonow`);
    lines.push(`DTSTAMP:${utcStamp(now)}`);
    lines.push(`SUMMARY:${escapeIcsText(task.title)}`);
    if (task.time) {
      lines.push(`DTSTART:${dateCompact(task.date)}T${timeCompact(task.time)}`);
      lines.push(`DTEND:${dateCompact(end.date)}T${timeCompact(end.time)}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${dateCompact(task.date)}`);
      lines.push(`DTEND;VALUE=DATE:${dateCompact(addDays(task.date, 1))}`);
    }
    const description = [];
    if (task.note) description.push(task.note);
    if (task.important) description.push('Важное');
    if (description.length) lines.push(`DESCRIPTION:${escapeIcsText(description.join('\n'))}`);
    if (Array.isArray(task.tags) && task.tags.length) {
      lines.push(`CATEGORIES:${task.tags.map((tag) => escapeIcsText(tag)).join(',')}`);
    }
    const rrule = recurrenceToRRule(task);
    if (rrule) lines.push(`RRULE:${rrule}`);
    if (task.done) lines.push('X-GONOW-DONE:TRUE');
    lines.push('STATUS:CONFIRMED');
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

function unfoldIcs(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n[ \t]/g, '')
    .split('\n');
}

function parseIcsDateTime(value, params) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  const dateOnly = /^(\d{4})(\d{2})(\d{2})$/.exec(raw);
  if (dateOnly || String(params || '').includes('VALUE=DATE')) {
    if (!dateOnly) return null;
    return { date: `${dateOnly[1]}-${dateOnly[2]}-${dateOnly[3]}`, time: null };
  }
  const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/i.exec(raw);
  if (!match) return null;
  if (match[7]) {
    const dt = new Date(
      Date.UTC(
        Number(match[1]),
        Number(match[2]) - 1,
        Number(match[3]),
        Number(match[4]),
        Number(match[5]),
        Number(match[6])
      )
    );
    if (Number.isNaN(dt.getTime())) return null;
    return {
      date: `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`,
      time: `${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`
    };
  }
  return {
    date: `${match[1]}-${match[2]}-${match[3]}`,
    time: `${match[4]}:${match[5]}`
  };
}

function parseRRule(value) {
  const map = {};
  for (const part of String(value || '')
    .toUpperCase()
    .split(';')) {
    const [key, val] = part.split('=');
    if (key && val) map[key] = val;
  }
  if (!map.FREQ) return { recurrence: 'none', recurrenceInterval: null };
  if (map.FREQ === 'DAILY') {
    const interval = Number(map.INTERVAL || 1);
    if (Number.isFinite(interval) && interval > 1) {
      return { recurrence: 'everyN', recurrenceInterval: Math.min(365, Math.max(2, Math.round(interval))) };
    }
    return { recurrence: 'daily', recurrenceInterval: null };
  }
  if (map.FREQ === 'WEEKLY') {
    const days = String(map.BYDAY || '')
      .split(',')
      .filter(Boolean);
    const weekdays = ['MO', 'TU', 'WE', 'TH', 'FR'];
    if (days.length === 5 && weekdays.every((day) => days.includes(day))) {
      return { recurrence: 'weekdays', recurrenceInterval: null };
    }
    return { recurrence: 'weekly', recurrenceInterval: null };
  }
  if (map.FREQ === 'MONTHLY') return { recurrence: 'monthly', recurrenceInterval: null };
  return { recurrence: 'none', recurrenceInterval: null };
}

function parseICS(text) {
  const lines = unfoldIcs(text);
  const events = [];
  let current = null;
  for (const line of lines) {
    if (/^BEGIN:VEVENT$/i.test(line)) {
      current = {};
      continue;
    }
    if (/^END:VEVENT$/i.test(line)) {
      if (current) events.push(current);
      current = null;
      continue;
    }
    if (!current) continue;
    const colon = line.indexOf(':');
    if (colon < 0) continue;
    const head = line.slice(0, colon);
    const value = line.slice(colon + 1);
    const segments = head.split(';');
    const name = String(segments.shift() || '')
      .trim()
      .toUpperCase();
    if (!name) continue;
    current[name] = { value, params: segments.join(';').toUpperCase() };
  }
  const tasks = [];
  for (const event of events) {
    const title = unescapeIcsText(event.SUMMARY && event.SUMMARY.value)
      .trim()
      .slice(0, 140);
    if (!title) continue;
    const start = parseIcsDateTime(event.DTSTART && event.DTSTART.value, event.DTSTART && event.DTSTART.params);
    if (!start) continue;
    const noteParts = [];
    const description = unescapeIcsText(event.DESCRIPTION && event.DESCRIPTION.value).trim();
    if (description) noteParts.push(description);
    const location = unescapeIcsText(event.LOCATION && event.LOCATION.value).trim();
    if (location) noteParts.push(`Место: ${location}`);
    const tags = String((event.CATEGORIES && event.CATEGORIES.value) || '')
      .split(/[,;]/)
      .map((tag) => unescapeIcsText(tag).trim())
      .filter(Boolean)
      .slice(0, 5);
    const rrule = parseRRule(event.RRULE && event.RRULE.value);
    const uid = String((event.UID && event.UID.value) || '').trim();
    const match = /^gonow-(.+)@gonow$/i.exec(uid);
    let id = match ? match[1] : '';
    if (!id) id = uid ? `ics-${uid.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80)}` : `ics-${crypto.randomUUID()}`;
    const done =
      String((event['X-GONOW-DONE'] && event['X-GONOW-DONE'].value) || '').toUpperCase() === 'TRUE' ||
      String((event.STATUS && event.STATUS.value) || '').toUpperCase() === 'COMPLETED';
    tasks.push({
      id,
      title,
      date: start.date,
      time: start.time,
      note: noteParts.join('\n').slice(0, 1000),
      recurrence: rrule.recurrence,
      recurrenceInterval: rrule.recurrenceInterval,
      notify: true,
      important: false,
      tags,
      done,
      doneAt: done ? new Date().toISOString() : null,
      archived: false
    });
  }
  return tasks;
}

function csvCell(value) {
  const text = String(value == null ? '' : value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function buildCSV(tasks) {
  const columns = [
    'id',
    'title',
    'date',
    'time',
    'done',
    'archived',
    'important',
    'tags',
    'note',
    'recurrence',
    'recurrenceInterval',
    'createdAt'
  ];
  const lines = [columns.join(',')];
  for (const task of Array.isArray(tasks) ? tasks : []) {
    lines.push(
      [
        task.id,
        task.title,
        task.date || '',
        task.time || '',
        task.done ? 'true' : 'false',
        task.archived ? 'true' : 'false',
        task.important ? 'true' : 'false',
        Array.isArray(task.tags) ? task.tags.join(', ') : '',
        task.note || '',
        task.recurrence || 'none',
        task.recurrenceInterval || '',
        task.createdAt || ''
      ]
        .map(csvCell)
        .join(',')
    );
  }
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

function markdownCell(value) {
  return String(value == null ? '' : value)
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, '<br>');
}

function buildMarkdown(tasks) {
  const lines = [
    '# Go, Now! — задачи',
    '',
    '| Статус | Задача | Дата | Время | Важное | Теги | Заметка |',
    '| --- | --- | --- | --- | --- | --- | --- |'
  ];
  for (const task of Array.isArray(tasks) ? tasks : []) {
    const status = task.archived ? 'Архив' : task.done ? 'Выполнено' : 'Активно';
    lines.push(
      `| ${status} | ${markdownCell(task.title)} | ${markdownCell(task.date || '—')} | ${markdownCell(task.time || '—')} | ${task.important ? '!' : ''} | ${markdownCell((task.tags || []).map((tag) => `#${tag}`).join(' '))} | ${markdownCell(task.note || '')} |`
    );
  }
  return `${lines.join('\n')}\n`;
}

module.exports = { buildICS, parseICS, buildCSV, buildMarkdown };
