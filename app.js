/* ==========================================================================
   Spring 2027 Schedule · Baruch College
   --------------------------------------------------------------------------
   The whole schedule lives in COURSES: to change it, edit only that array.
   Everything else (today panel, stats, weekly grid, agenda, floors and
   course cards) is generated automatically. No external dependencies.
   ========================================================================== */

/* ------------------------------ */
/* 1. Schedule data               */
/* ------------------------------ */

const DAYS = [
  { id: 'monday', name: 'Monday', short: 'Mon', jsDay: 1 },
  { id: 'tuesday', name: 'Tuesday', short: 'Tue', jsDay: 2 },
  { id: 'wednesday', name: 'Wednesday', short: 'Wed', jsDay: 3 },
  { id: 'thursday', name: 'Thursday', short: 'Thu', jsDay: 4 },
  { id: 'friday', name: 'Friday', short: 'Fri', jsDay: 5 },
  { id: 'saturday', name: 'Saturday', short: 'Sat', jsDay: 6 },
];

const COURSES = [
  {
    id: 'eng',
    code: 'ENG 2150',
    title: 'Writing II',
    icon: '✍️',
    meetings: [
      { days: ['monday', 'wednesday'], start: '09:55', end: '11:35', building: 'Newman Vertical Campus', room: '6‑165' },
    ],
  },
  {
    id: 'his',
    code: 'HIS 1003',
    title: 'Themes in Global History Since 1500 C.E.',
    icon: '🌍',
    meetings: [
      { days: ['monday', 'wednesday'], start: '12:50', end: '14:05', building: 'Newman Vertical Campus', room: '3‑160' },
    ],
  },
  {
    id: 'phy',
    code: 'PHY 2002',
    title: 'Fundamentals of Physics: Theory and Practice',
    icon: '⚛️',
    meetings: [
      { days: ['tuesday', 'thursday'], start: '09:05', end: '10:20', online: true },
    ],
  },
  {
    id: 'mth',
    code: 'MTH 2009',
    title: 'Precalculus (LEC)',
    icon: '📐',
    meetings: [
      { days: ['tuesday', 'thursday'], start: '10:45', end: '12:00', building: 'Newman Vertical Campus', room: '6‑119' },
      { days: ['friday'], start: '09:05', end: '10:20', building: 'Newman Vertical Campus', room: '6‑180' },
      { days: ['friday'], start: '10:45', end: '12:00', building: 'Newman Vertical Campus', room: '6‑119' },
    ],
  },
  {
    id: 'law',
    code: 'LAW 1101',
    title: 'Fundamentals of Business Law',
    icon: '⚖️',
    meetings: [
      { days: ['saturday'], start: '11:10', end: '14:05', online: true },
    ],
  },
];

/* ------------------------------ */
/* 1b. Academic calendar          */
/* ------------------------------ */

/*
 * Official Spring 2027 dates (Baruch College).
 * kind:
 *   noclasses → No Classes Scheduled
 *   closed    → College Closed
 *   recess    → Spring Recess (start–end range)
 *   finals    → Final Examinations (start–end range, no regular classes)
 *   schedule  → classes follow another day's schedule (follows: id from DAYS)
 *   deadline / milestone → administrative and academic dates
 * Dates are local to New York (YYYY-MM-DD) and compared as text.
 */
const TERM = {
  firstDay: '2027-01-28',
  lastClassDay: '2027-05-20',
  lastDay: '2027-05-27',
};

const OFF_KINDS = ['noclasses', 'closed', 'recess', 'finals'];

const ACADEMIC_CALENDAR = [
  {
    date: '2027-01-21',
    kind: 'deadline',
    title: 'Last day to submit a Permit application',
    short: 'Permit application',
  },
  {
    date: '2027-01-27',
    kind: 'deadline',
    title: 'Last day to drop with a 100% refund',
    short: 'Drop with 100% refund',
  },
  {
    date: '2027-01-28',
    kind: 'milestone',
    title: 'First day of classes',
    short: 'First day of classes',
    detail: 'Late registration begins: $25 late fee and $18 program change fee.',
  },
  {
    date: '2027-02-03',
    kind: 'deadline',
    title: 'Last day to add a course',
    short: 'Last day to add a course',
    detail: 'Also: last day to drop with a 75% refund and financial aid enrollment certification date.',
  },
  {
    date: '2027-02-04',
    kind: 'deadline',
    title: 'Enrollment verification rosters available',
    short: 'Enrollment verification',
    detail: 'Verification of Enrollment Rosters · WD grade is assigned.',
  },
  {
    date: '2027-02-06',
    kind: 'noclasses',
    title: 'No classes scheduled',
    short: 'No classes scheduled',
    detail: 'No Classes Scheduled.',
  },
  {
    date: '2027-02-10',
    kind: 'deadline',
    title: 'Last day to drop with a 50% refund',
    short: 'Drop with 50% refund',
  },
  {
    date: '2027-02-12',
    kind: 'closed',
    title: 'College closed',
    short: 'College closed',
    detail: 'College Closed · No classes.',
  },
  {
    date: '2027-02-15',
    kind: 'closed',
    title: 'College closed',
    short: 'College closed',
    detail: 'College Closed · Last day to apply for Spring 2027 graduation.',
  },
  {
    date: '2027-02-17',
    kind: 'deadline',
    title: 'Census date (Form-A cutoff)',
    short: 'Census and 25% refund drop',
    detail: 'Last day to drop with a 25% refund (no refund after this date), to request Pass/Fail (WSAS-Undergrad), and to change or declare a major/minor.',
  },
  {
    date: '2027-02-18',
    kind: 'deadline',
    title: 'WN and W grades assigned',
    short: 'WN and W grades',
    detail: 'WN for unverified enrollment; W for withdrawals.',
  },
  {
    date: '2027-02-27',
    kind: 'deadline',
    title: 'WA grades assigned',
    short: 'WA grades',
    detail: 'Immunization non-compliance.',
  },
  {
    date: '2027-03-10',
    kind: 'noclasses',
    title: 'No classes scheduled',
    short: 'No classes scheduled',
    detail: 'No Classes Scheduled.',
  },
  {
    date: '2027-03-11',
    kind: 'schedule',
    title: 'Classes follow a Wednesday schedule',
    short: 'Wednesday schedule',
    detail: 'Schedule Change · Classes follow a Wednesday Schedule.',
    follows: 'wednesday',
  },
  {
    date: '2027-03-28',
    kind: 'noclasses',
    title: 'No classes scheduled',
    short: 'No classes scheduled',
    detail: 'No Classes Scheduled.',
  },
  {
    date: '2027-03-30',
    kind: 'schedule',
    title: 'Classes follow a Monday schedule',
    short: 'Monday schedule',
    detail: 'Schedule Change · Classes follow a Monday Schedule.',
    follows: 'monday',
  },
  {
    date: '2027-04-04',
    kind: 'deadline',
    title: 'Session 60% R2T4 date',
    short: 'R2T4 date (60%)',
  },
  {
    date: '2027-04-05',
    kind: 'deadline',
    title: 'Last day to withdraw from a course with a W grade',
    short: 'Withdrawal with a W grade',
  },
  {
    start: '2027-04-21',
    end: '2027-04-29',
    kind: 'recess',
    title: 'Spring recess',
    short: 'Spring recess',
    detail: 'Spring Recess · No classes from Wednesday, April 21 to Thursday, April 29.',
  },
  {
    date: '2027-05-17',
    kind: 'noclasses',
    title: 'No classes scheduled',
    short: 'No classes scheduled',
    detail: 'No Classes Scheduled.',
  },
  {
    date: '2027-05-20',
    kind: 'milestone',
    title: 'Last day of classes',
    short: 'Last day of classes',
  },
  {
    start: '2027-05-21',
    end: '2027-05-27',
    kind: 'finals',
    title: 'Final exams',
    short: 'Final exams',
    detail: 'Final Examinations · No regular classes.',
  },
  {
    date: '2027-05-27',
    kind: 'milestone',
    title: 'End of spring term',
    short: 'End of term',
    detail: 'End of Spring Term · Last day of final exams.',
  },
  {
    date: '2027-06-01',
    kind: 'deadline',
    title: 'Spring 2027 degree conferral',
    short: 'Degree conferral',
    detail: 'Spring 2027 Degree Conferral Date · Deadline to submit final grades.',
  },
];

/* ------------------------------ */
/* 2. Constants and utilities     */
/* ------------------------------ */

const ONLINE_LABEL = 'Online · Synchronous';

// Visible range of the weekly grid (8:30 AM – 2:30 PM)
const GRID_START = 8 * 60 + 30;
const GRID_END = 14 * 60 + 30;
const GRID_SPAN = GRID_END - GRID_START;
const HOURS = [9, 10, 11, 12, 13, 14];

const DAY_MAP = new Map(DAYS.map((day) => [day.id, day]));
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const DAY_FMT = new Intl.DateTimeFormat('en-US', { weekday: 'long' });
const DATE_FMT = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

// Months covered by the semester calendar (index = year * 12 + month)
const CAL_FIRST_MONTH_IDX = 2027 * 12 + 0; // January 2027
const CAL_LAST_MONTH_IDX = 2027 * 12 + 5; // June 2027

const ICONS = {
  clock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
};

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatClock(total) {
  const h24 = Math.floor(total / 60);
  const minutes = total % 60;
  return {
    clock: `${h24 % 12 || 12}:${String(minutes).padStart(2, '0')}`,
    period: h24 >= 12 ? 'PM' : 'AM',
  };
}

/** "09:55" or 595 → "9:55 AM" */
function formatTime(value) {
  const { clock, period } = formatClock(typeof value === 'number' ? value : toMinutes(value));
  return `${clock} ${period}`;
}

function formatTimeRange(start, end) {
  return `${formatTime(start)} – ${formatTime(end)}`;
}

/** "9:05 AM – 10:20 AM", full and unambiguous for the week blocks */
function formatBlockRange(start, end) {
  return `${formatTime(start)} – ${formatTime(end)}`;
}

/** Large time with the clock and AM/PM separated: 9:55 AM → 11:35 AM */
function timeRangeMarkup(startMin, endMin) {
  const part = (total) => {
    const { clock, period } = formatClock(total);
    return `<span class="tr__part">${clock}<span class="tr__ampm">${period}</span></span>`;
  };
  return `<span class="tr">${part(startMin)}<span class="tr__arrow" aria-hidden="true">→</span><span class="sr-only"> to </span>${part(endMin)}</span>`;
}

/** 100 → "1 h 40 min" */
function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** 13 → "1 PM", 12 → "12 PM" */
function formatHour(h24) {
  return `${h24 % 12 || 12} ${h24 >= 12 ? 'PM' : 'AM'}`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

/** ['monday', 'wednesday'] → "Monday and Wednesday" */
function joinDays(dayIds) {
  const names = dayIds.map((id) => DAY_MAP.get(id).name);
  return names.length === 1
    ? names[0]
    : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** ['monday', 'wednesday'] → "Mon and Wed" */
function joinShortDays(dayIds) {
  const names = dayIds.map((id) => DAY_MAP.get(id).short);
  return names.length === 1
    ? names[0]
    : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** "6‑165" → 6; returns null for online classes */
function floorOf(meeting) {
  if (meeting.online) return null;
  const match = String(meeting.room).match(/\d+/);
  return match ? Number(match[0]) : null;
}

/** "Floor 6 · Room 6‑165" or "Online · Synchronous" */
function placeOf(meeting) {
  if (meeting.online) return ONLINE_LABEL;
  const floor = floorOf(meeting);
  const room = `Room\u00A0${meeting.room}`;
  return floor === null ? room : `Floor ${floor} · ${room}`;
}

/** "Room 6‑165" or "Online", for the week blocks */
function shortPlaceOf(meeting) {
  return meeting.online ? 'Online' : `Room\u00A0${meeting.room}`;
}

/** "on floor 6, room 6‑165" or "online (synchronous)" */
function placeSentence(meeting) {
  if (meeting.online) return 'online (synchronous)';
  const floor = floorOf(meeting);
  return floor === null
    ? `in room ${meeting.room}`
    : `on floor ${floor}, room ${meeting.room}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isoDate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** "2027-02-12" → local Date at midnight */
function parseIsoDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Start / end date of a calendar event (single-day events use date) */
function calStart(ev) {
  return ev.date || ev.start;
}

function calEnd(ev) {
  return ev.end || ev.date || ev.start;
}

function eventsOnIso(iso) {
  return ACADEMIC_CALENDAR.filter((ev) => calStart(ev) <= iso && iso <= calEnd(ev));
}

/** "2027-02-12" → "Friday, February 12" (or "February 12" without weekday) */
function formatIsoLong(iso, { weekday = true } = {}) {
  const d = parseIsoDate(iso);
  const wd = weekday ? `${WEEKDAYS_LONG[d.getDay()]}, ` : '';
  return `${wd}${MONTHS_LONG[d.getMonth()]} ${d.getDate()}`;
}

/** "2027-02-12" → "Fri, Feb 12" */
function formatIsoShort(iso) {
  const d = parseIsoDate(iso);
  return `${WEEKDAYS_SHORT[d.getDay()]}, ${MONTHS_SHORT[d.getMonth()]} ${d.getDate()}`;
}

/** "from Wednesday, April 21 to Thursday, April 29" */
function formatRangeSentence(ev) {
  const s = parseIsoDate(calStart(ev));
  const e = parseIsoDate(calEnd(ev));
  const left = `${WEEKDAYS_LONG[s.getDay()]}, ${MONTHS_LONG[s.getMonth()]} ${s.getDate()}`;
  const right = `${WEEKDAYS_LONG[e.getDay()]}, ${MONTHS_LONG[e.getMonth()]} ${e.getDate()}`;
  return `from ${left} to ${right}`;
}

/** Add days to a local date, dropping the time */
function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Absolute day number for a YYYY-MM-DD date (to subtract dates without daylight saving issues) */
function isoDayNumber(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

/** "2027-02-09" → "2027-02-12" = 3 */
function daysFromTo(fromIso, toIso) {
  return isoDayNumber(toIso) - isoDayNumber(fromIso);
}

/** (2027, 1) → "February 2027" */
function formatMonthYear(year, month) {
  return `${capitalize(MONTHS_LONG[month])} ${year}`;
}

/** Effective schedule for a date: detects no-class days and schedule changes */
const dayScheduleCache = new Map();

function buildDaySchedule(date) {
  const iso = isoDate(date);
  const evs = eventsOnIso(iso);
  const weekday = DAYS.find((day) => day.jsDay === date.getDay()) || null;
  const closedEv = evs.find((ev) => ev.kind === 'closed') || null;
  const recessEv = evs.find((ev) => ev.kind === 'recess') || null;
  const noClassEv = evs.find((ev) => ev.kind === 'noclasses') || null;
  const finalsEv = evs.find((ev) => ev.kind === 'finals') || null;
  const scheduleEv = evs.find((ev) => ev.kind === 'schedule') || null;
  const offEv = closedEv || recessEv || noClassEv || finalsEv || null;
  const inTerm = iso >= TERM.firstDay && iso <= TERM.lastClassDay;

  let effectiveDayId = null;
  if (inTerm && weekday && !offEv) {
    effectiveDayId = scheduleEv && scheduleEv.follows ? scheduleEv.follows : weekday.id;
  }

  return {
    iso,
    date,
    evs,
    weekday,
    closedEv,
    recessEv,
    noClassEv,
    finalsEv,
    scheduleEv,
    offEv,
    inTerm,
    effectiveDayId,
    isOverride: Boolean(inTerm && weekday && !offEv && scheduleEv && scheduleEv.follows),
    list: effectiveDayId ? sessionsByDay.get(effectiveDayId) : [],
  };
}

function getDaySchedule(date) {
  const key = isoDate(date);
  let ctx = dayScheduleCache.get(key);
  if (!ctx) {
    ctx = buildDaySchedule(date);
    dayScheduleCache.set(key, ctx);
  }
  return ctx;
}

/** Find the next class after a date (skips days off and applies schedule changes) */
function nextClassAfter(fromDate) {
  for (let offset = 1; offset <= 370; offset += 1) {
    const date = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + offset);
    const iso = isoDate(date);
    if (iso > TERM.lastClassDay) break;
    const ctx = getDaySchedule(date);
    if (!ctx.effectiveDayId || !ctx.list.length) continue;

    const session = ctx.list[0];
    const startDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      Math.floor(session.startMin / 60),
      session.startMin % 60,
      0,
      0,
    );
    return { date, ctx, day: DAY_MAP.get(ctx.effectiveDayId), session, startDate };
  }
  return null;
}

/* ------------------------------ */
/* 3. Derived data                */
/* ------------------------------ */

const sessions = [];
for (const course of COURSES) {
  for (const meeting of course.meetings) {
    const startMin = toMinutes(meeting.start);
    const endMin = toMinutes(meeting.end);
    for (const dayId of meeting.days) {
      sessions.push({
        course,
        meeting,
        dayId,
        startMin,
        endMin,
        duration: endMin - startMin,
      });
    }
  }
}

const sessionsByDay = new Map(DAYS.map((day) => [day.id, []]));
for (const session of sessions) {
  sessionsByDay.get(session.dayId).push(session);
}
for (const list of sessionsByDay.values()) {
  list.sort((a, b) => a.startMin - b.startMin);
}

const totalWeeklyMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);
const activeDays = DAYS.filter((day) => sessionsByDay.get(day.id).length > 0).length;
const onlineCourses = COURSES.filter((course) => course.meetings.every((m) => m.online)).length;

// Updated every second so the clock and countdown stay live
let now = new Date();
let nowMinutes = now.getHours() * 60 + now.getMinutes();
let today = DAYS.find((day) => day.jsDay === now.getDay()) || null;
let todayCtx = getDaySchedule(now);

/* ------------------------------ */
/* 4. State and DOM references    */
/* ------------------------------ */

const root = document.documentElement;

const els = {
  today: document.getElementById('today'),
  todayWeekday: document.getElementById('todayWeekday'),
  todayDate: document.getElementById('todayDate'),
  todaySummary: document.getElementById('todaySummary'),
  todayCards: document.getElementById('todayCards'),
  todayJump: document.getElementById('todayJump'),
  todayJumpLabel: document.getElementById('todayJumpLabel'),
  livePanel: document.getElementById('livePanel'),
  liveClock: document.getElementById('liveClock'),
  liveSeconds: document.getElementById('liveSeconds'),
  liveAmpm: document.getElementById('liveAmpm'),
  liveCountdown: document.getElementById('liveCountdown'),
  liveProgress: document.getElementById('liveProgress'),
  liveProgressBar: document.getElementById('liveProgressBar'),
  liveProgressFill: document.getElementById('liveProgressFill'),
  liveContext: document.getElementById('liveContext'),
  stats: document.getElementById('stats'),
  weekScroll: document.querySelector('.week-scroll'),
  weekBoard: document.getElementById('weekBoard'),
  tabs: document.getElementById('dayTabs'),
  agenda: document.getElementById('agendaPanel'),
  floorsGrid: document.getElementById('floorsGrid'),
  coursesGrid: document.getElementById('coursesGrid'),
  coursesSubtitle: document.getElementById('coursesSubtitle'),
  themeToggle: document.getElementById('themeToggle'),
  themeMeta: document.querySelector('meta[name="theme-color"]'),
  appleStatusBar: document.getElementById('appleStatusBar'),
  notice: document.getElementById('notice'),
  noticeBadge: document.getElementById('noticeBadge'),
  noticePrimary: document.getElementById('noticePrimary'),
  noticeMeta: document.getElementById('noticeMeta'),
  noticeToggle: document.getElementById('noticeToggle'),
  noticeToggleLabel: document.getElementById('noticeToggleLabel'),
  noticeCount: document.getElementById('noticeCount'),
  noticeDates: document.getElementById('noticeDates'),
  nextDay: document.getElementById('nextDay'),
  nextDayTitle: document.getElementById('nextDayTitle'),
  nextDayDetail: document.getElementById('nextDayDetail'),
  calMonthLabel: document.getElementById('calMonthLabel'),
  calPrev: document.getElementById('calPrev'),
  calNext: document.getElementById('calNext'),
  calToday: document.getElementById('calToday'),
  calOverview: document.getElementById('calOverview'),
  calGrid: document.getElementById('calGrid'),
  calDetail: document.getElementById('calDetail'),
  calMilestones: document.getElementById('calMilestones'),
  calExport: document.getElementById('calExport'),
  calExportStatus: document.getElementById('calExportStatus'),
  installBtn: document.getElementById('installBtn'),
  installDialog: document.getElementById('installDialog'),
  installClose: document.getElementById('installClose'),
  installBody: document.getElementById('installBody'),
};

let selectedDayId = (today || DAYS[0]).id;
let lastDayStamp = isoDate(now);
let lastStateKey = '';
let clockTimer = null;
let deferredInstallPrompt = null;
let noticeOpen = false;
let calMonthIdx = CAL_FIRST_MONTH_IDX;
let calSelectedIso = null;
let calAuto = true;

/* ------------------------------ */
/* 5. Render                      */
/* ------------------------------ */

function renderStats() {
  const items = [
    { label: 'Courses', value: String(COURSES.length) },
    { label: 'Classes per week', value: String(sessions.length) },
    { label: 'Days with classes', value: String(activeDays) },
    { label: 'Class hours', value: formatDuration(totalWeeklyMinutes) },
  ];

  els.stats.innerHTML = items.map(({ label, value }) => `
    <div class="stat">
      <dt class="stat__label">${label}</dt>
      <dd class="stat__value">${value}</dd>
    </div>
  `).join('');
}

/**
 * "In progress" or "Next" only for the class list that applies today.
 * On schedule-change days (e.g. a Thursday with a Wednesday schedule),
 * the list is the effective day's, not the real weekday's.
 */
function statusFor(session, list) {
  if (!todayCtx || list !== todayCtx.list || !todayCtx.effectiveDayId) return null;
  if (nowMinutes >= session.endMin) {
    return { label: 'Completed', kind: 'done' };
  }
  if (nowMinutes >= session.startMin && nowMinutes < session.endMin) {
    return { label: 'In progress', kind: 'now' };
  }
  const next = list.find((s) => s.startMin > nowMinutes);
  if (next === session) return { label: 'Next', kind: 'next' };
  return null;
}

/** Floor and room in two separate cells; for online classes, location and session */
function whereMarkup(meeting) {
  if (meeting.online) {
    return `
      <dl class="where">
        <div class="where__cell">
          <dt class="where__label">Location</dt>
          <dd class="where__value where__value--sm">Online</dd>
        </div>
        <div class="where__cell">
          <dt class="where__label">Session</dt>
          <dd class="where__value where__value--sm">Synchronous</dd>
        </div>
      </dl>
      <p class="where__building">No physical room</p>
    `;
  }

  return `
    <dl class="where">
      <div class="where__cell">
        <dt class="where__label">Floor</dt>
        <dd class="where__value">${floorOf(meeting) ?? '—'}</dd>
      </div>
      <div class="where__cell">
        <dt class="where__label">Room</dt>
        <dd class="where__value">${escapeHtml(meeting.room)}</dd>
      </div>
    </dl>
    <p class="where__building">${escapeHtml(meeting.building)}</p>
  `;
}

/**
 * Class card shared by "Today" and "By day".
 * Shows the time large and the place split into Floor / Room.
 */
function renderClassCard(session, { index = 0, featured = false, status = null } = {}) {
  const { course, meeting } = session;
  const isOnline = Boolean(meeting.online);
  const isDone = Boolean(status && status.kind === 'done');
  const heading = featured ? 'h2' : 'h4';
  const classes = `${featured ? 'class-card class-card--today' : 'class-card'}${isDone ? ' is-done' : ''}`;
  const statusMark = isDone ? '<span class="status__check" aria-hidden="true">✓</span>' : '';
  const statusChip = status ? `<span class="status status--${status.kind}">${statusMark}${status.label}</span>` : '';

  return `
    <article class="${classes}" data-course="${course.id}" style="--i: ${index}">
      <div class="class-card__when">
        <p class="class-card__time">${timeRangeMarkup(session.startMin, session.endMin)}</p>
        <p class="class-card__duration">${formatDuration(session.duration)}</p>
      </div>
      <div class="class-card__info">
        <div class="class-card__top">
          <span class="course-code">${course.code}</span>
          <span class="badge${isOnline ? ' badge--online' : ''}">${isOnline ? 'Online' : 'In person'}</span>
          ${statusChip}
        </div>
        <${heading} class="class-card__title">${escapeHtml(course.title)}</${heading}>
      </div>
      <div class="class-card__place">${whereMarkup(meeting)}</div>
    </article>
  `;
}

function renderTodayEmpty() {
  const next = nextClassAfter(now);
  if (!next) {
    return `
      <div class="today__empty">
        <p class="today__empty-title">No classes today.</p>
        <p class="today__empty-text">There are no more regular classes left in the semester.</p>
      </div>
    `;
  }

  const { date, ctx, session } = next;
  const dateLabel = `${WEEKDAYS_LONG[date.getDay()]}, ${MONTHS_LONG[date.getMonth()]} ${date.getDate()}`;
  const override = ctx.isOverride
    ? ` (${DAY_MAP.get(ctx.effectiveDayId).name} schedule)`
    : '';
  return `
    <div class="today__empty">
      <p class="today__empty-title">No classes today.</p>
      <p class="today__empty-text">
        Your next class is on <strong>${dateLabel}</strong>${override}:
        <strong>${session.course.code}</strong> (${escapeHtml(session.course.title)}),
        from ${formatTime(session.startMin)} to ${formatTime(session.endMin)}, ${placeSentence(session.meeting)}.
      </p>
    </div>
  `;
}

function renderToday({ animate = true } = {}) {
  const weekday = capitalize(DAY_FMT.format(now));
  const longDate = DATE_FMT.format(now);

  els.todayWeekday.textContent = weekday;
  els.todayDate.textContent = longDate;
  els.todayDate.setAttribute('datetime', isoDate(now));
  els.todayJumpLabel.textContent = `Today · ${MONTHS_SHORT[now.getMonth()]} ${now.getDate()}`;
  els.todayJump.setAttribute('aria-label', `Go to today, ${weekday}, ${longDate}`);
  els.todayCards.classList.toggle('no-anim', !animate);

  const list = todayCtx.list;

  if (!list.length) {
    els.todaySummary.innerHTML = '<span class="today__count today__count--empty">No classes today</span>';
    els.todayCards.innerHTML = renderTodayEmpty();
    return;
  }

  const total = list.reduce((sum, s) => sum + s.duration, 0);
  const doneCount = list.filter((session) => nowMinutes >= session.endMin).length;
  const progressTag = doneCount > 0
    ? `<span class="today__progress"><strong>${doneCount}</strong> of ${list.length} ${list.length === 1 ? 'class completed' : 'classes completed'}</span>`
    : '';
  const overrideTag = todayCtx.isOverride
    ? `<span class="today__window today__window--override">${DAY_MAP.get(todayCtx.effectiveDayId).name} schedule</span>`
    : '';
  els.todaySummary.innerHTML = `
    <span class="today__count"><strong>${list.length}</strong> ${list.length === 1 ? 'class' : 'classes'} today</span>
    <span class="today__window">${formatTimeRange(list[0].startMin, list[list.length - 1].endMin)} · ${formatDuration(total)}</span>
    ${progressTag}
    ${overrideTag}
  `;

  els.todayCards.innerHTML = list
    .map((session, index) => renderClassCard(session, {
      index,
      featured: true,
      status: statusFor(session, list),
    }))
    .join('');
}

/* ------------------------------ */
/* 5b. Live clock and countdown   */
/* ------------------------------ */

/** Seconds elapsed since midnight */
function secondsOfDay(date) {
  return date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds();
}

/** 4500 → "1 h 15 min"; 179 → "2 min 59 s"; 45 → "45 s" */
function formatCountdown(totalSeconds) {
  const total = Math.max(0, totalSeconds);
  if (total < 60) return `${total} s`;
  if (total < 3600) {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return s ? `${m} min ${s} s` : `${m} min`;
  }
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** Like formatCountdown, but uses days when 24 h or more remain */
function formatWait(totalSeconds) {
  if (totalSeconds >= 86400) {
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const dayLabel = plural(days, 'day', 'days');
    return hours ? `${dayLabel} and ${hours} h` : dayLabel;
  }
  return formatCountdown(totalSeconds);
}

/** What is happening now: class in progress, next class or none */
function currentLiveState() {
  const list = todayCtx.list;
  const nowSec = secondsOfDay(now);

  const active = list.find((s) => nowSec >= s.startMin * 60 && nowSec < s.endMin * 60);
  if (active) {
    return { state: 'now', session: active, remaining: active.endMin * 60 - nowSec };
  }

  const nextToday = list.find((s) => nowSec < s.startMin * 60);
  if (nextToday) {
    return { state: 'next', session: nextToday, remaining: nextToday.startMin * 60 - nowSec, today: true };
  }

  const upcoming = nextClassAfter(now);
  if (upcoming) {
    const remaining = Math.ceil((upcoming.startDate.getTime() - now.getTime()) / 1000);
    return { state: 'next', session: upcoming.session, remaining, today: false, next: upcoming };
  }

  return { state: 'none' };
}

/** End of the most recent real class before `fromDate` (null before the semester's first class) */
function previousClassEnd(fromDate) {
  for (let offset = 0; offset <= 370; offset += 1) {
    const date = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() - offset);
    const iso = isoDate(date);
    if (iso < TERM.firstDay) break;
    const ctx = getDaySchedule(date);
    if (!ctx.effectiveDayId || !ctx.list.length) continue;
    for (let i = ctx.list.length - 1; i >= 0; i -= 1) {
      const session = ctx.list[i];
      const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), Math.floor(session.endMin / 60), session.endMin % 60, 0, 0);
      if (endDate.getTime() <= fromDate.getTime()) return { date, ctx, session, endDate };
    }
  }
  return null;
}

/**
 * Progress for the clock bar:
 *   class → elapsed fraction of the class in progress.
 *   wait  → elapsed fraction between the end of the previous class and the start of the next.
 *   idle  → waiting for the semester to start (no previous class yet).
 *   none  → no upcoming classes (finals or semester ended).
 */
function liveProgressState(info) {
  if (info.state === 'now') {
    const startSec = info.session.startMin * 60;
    const span = (info.session.endMin - info.session.startMin) * 60;
    const nowSec = secondsOfDay(now);
    return { mode: 'class', pct: span > 0 ? Math.min(1, Math.max(0, (nowSec - startSec) / span)) : 0 };
  }

  if (info.state === 'next') {
    const prev = previousClassEnd(now);
    if (!prev) return { mode: 'idle', pct: null };
    const nextStart = info.today
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(info.session.startMin / 60), info.session.startMin % 60, 0, 0)
      : info.next.startDate;
    const span = nextStart.getTime() - prev.endDate.getTime();
    const elapsed = now.getTime() - prev.endDate.getTime();
    return { mode: 'wait', pct: span > 0 ? Math.min(1, Math.max(0, elapsed / span)) : 0 };
  }

  return { mode: 'none', pct: null };
}

/** "on Friday, February 5 at 9:05 AM" · "tomorrow, Friday, February 5, at 9:05 AM" · "on Thursday, January 28 at 9:55 AM" */
function formatNextClassWhen(next) {
  const nextIso = next.ctx ? next.ctx.iso : isoDate(next.date);
  const diff = daysFromTo(todayCtx.iso, nextIso);
  const date = next.date;
  const time = formatTime(next.session.startMin);
  const weekday = WEEKDAYS_LONG[date.getDay()];
  const dateLabel = `${weekday}, ${MONTHS_LONG[date.getMonth()]} ${date.getDate()}`;
  if (diff === 1) return `tomorrow, ${dateLabel}, at ${time}`;
  return `on ${dateLabel} at ${time}`;
}

/** Context line for the clock: what is on now, what just ended or when you are back */
function liveContextText(info) {
  const list = todayCtx.list;
  const iso = todayCtx.iso;

  if (info.state === 'now') {
    const index = list.indexOf(info.session);
    const lead = list.length > 1
      ? `Class ${index + 1} of ${list.length} today`
      : 'Your only class today';
    return `${lead} · ends at ${formatTime(info.session.endMin)}`;
  }

  if (list.length) {
    if (info.state === 'next' && info.today) {
      const done = list.filter((s) => nowMinutes >= s.endMin).length;
      if (done === 0) {
        return list.length > 1
          ? `You have ${plural(list.length, 'class', 'classes')} today · the first starts at ${formatTime(info.session.startMin)}`
          : `Your class today starts at ${formatTime(info.session.startMin)}`;
      }
      return `${done} of ${list.length} classes completed · the next starts at ${formatTime(info.session.startMin)}`;
    }
    return info.next
      ? `You're done with classes today · you're back ${formatNextClassWhen(info.next)}`
      : "You're done with classes today · no more classes left this semester";
  }

  if (!info.next) {
    if (todayCtx.finalsEv) {
      return `Final exams until ${formatIsoLong(calEnd(todayCtx.finalsEv))} · no regular classes`;
    }
    if (iso > TERM.lastDay) {
      return `The semester ended on ${formatIsoLong(TERM.lastDay)} · no more classes`;
    }
    return 'No more classes scheduled this semester';
  }

  if (iso < TERM.firstDay) {
    return `Classes start ${formatNextClassWhen(info.next)}`;
  }
  if (todayCtx.closedEv) {
    return `The college is closed today · you're back ${formatNextClassWhen(info.next)}`;
  }
  if (todayCtx.recessEv) {
    return `Spring recess · you're back ${formatNextClassWhen(info.next)}`;
  }
  if (todayCtx.noClassEv) {
    return `No classes scheduled today · you're back ${formatNextClassWhen(info.next)}`;
  }
  return `No classes today · you're back ${formatNextClassWhen(info.next)}`;
}

/** DOM state of the progress bar to avoid rewriting attributes needlessly */
let liveProgressLast = { mode: null, rounded: -1 };

/** Paint the clock progress bar (class in progress, wait or waiting for the semester) */
function updateLiveProgress(info) {
  const wrap = els.liveProgress;
  if (!wrap) return;
  const bar = els.liveProgressBar;
  const fill = els.liveProgressFill;
  const prog = liveProgressState(info);

  if (prog.mode === 'none') {
    if (liveProgressLast.mode !== 'none') {
      liveProgressLast = { mode: 'none', rounded: -1 };
      wrap.dataset.mode = 'none';
      bar.removeAttribute('aria-valuenow');
      bar.removeAttribute('aria-valuetext');
      bar.setAttribute('aria-label', 'No upcoming classes scheduled');
      fill.style.width = '';
      fill.style.transition = '';
    }
    if (!wrap.hidden) wrap.hidden = true;
    return;
  }

  if (wrap.hidden) wrap.hidden = false;
  const modeChanged = liveProgressLast.mode !== prog.mode;
  if (modeChanged) {
    wrap.dataset.mode = prog.mode;
    liveProgressLast = { mode: prog.mode, rounded: -1 };
    if (prog.mode === 'idle') {
      fill.style.width = '';
      fill.style.transition = '';
      bar.removeAttribute('aria-valuenow');
      bar.setAttribute('aria-label', 'Waiting for classes to start');
      bar.setAttribute('aria-valuetext', 'Waiting for classes to start');
      return;
    }
    // When the state changes the bar starts from zero at once, without animating the jump
    fill.style.transition = 'none';
  }

  if (prog.mode === 'idle') return;

  const pct = Math.min(1, Math.max(0, prog.pct)) * 100;
  fill.style.width = `${pct.toFixed(3)}%`;
  if (modeChanged) {
    void fill.offsetWidth; // apply the new width before restoring the transition
    fill.style.transition = '';
  }

  const rounded = Math.round(pct);
  if (rounded !== liveProgressLast.rounded) {
    liveProgressLast.rounded = rounded;
    bar.setAttribute('aria-label', prog.mode === 'class' ? 'Class progress' : 'Wait until the next class');
    bar.setAttribute('aria-valuenow', String(rounded));
    bar.setAttribute('aria-valuetext', prog.mode === 'class'
      ? `${rounded}% of class elapsed`
      : `${rounded}% of wait elapsed`);
  }
}

/** Paint the clock and countdown; runs every second */
function updateLive() {
  const { clock, period } = formatClock(now.getHours() * 60 + now.getMinutes());
  els.liveClock.textContent = clock;
  els.liveSeconds.textContent = `:${String(now.getSeconds()).padStart(2, '0')}`;
  els.liveAmpm.textContent = period;

  const info = currentLiveState();
  els.livePanel.dataset.state = info.state;

  if (info.state === 'now') {
    els.liveCountdown.innerHTML = `${info.session.course.code} in progress · ends in <strong>${formatCountdown(info.remaining)}</strong>`;
  } else if (info.state === 'next') {
    const wait = formatWait(info.remaining);
    els.liveCountdown.innerHTML = `<strong>${wait}</strong> until ${info.session.course.code}`;
  } else {
    els.liveCountdown.textContent = 'No upcoming classes scheduled.';
  }

  updateLiveProgress(info);

  if (els.liveContext) {
    const context = liveContextText(info);
    if (els.liveContext.textContent !== context) els.liveContext.textContent = context;
  }
}

/** Status key ("In progress" / "Next"), to redraw only when it changes */
function currentStateKey() {
  const list = todayCtx.list;
  const statuses = list
    .map((session) => {
      const status = statusFor(session, list);
      return status ? status.kind : '-';
    })
    .join(',');
  return `${todayCtx.iso}|${todayCtx.effectiveDayId || 'none'}|${statuses}`;
}

/** Every-second tick: clock, day change and class status change */
function tickLive() {
  now = new Date();
  nowMinutes = now.getHours() * 60 + now.getMinutes();
  today = DAYS.find((day) => day.jsDay === now.getDay()) || null;
  todayCtx = getDaySchedule(now);

  const stamp = isoDate(now);
  if (stamp !== lastDayStamp) {
    lastDayStamp = stamp;
    selectedDayId = (today || DAYS[0]).id;
    renderToday({ animate: false });
    renderNotice();
    renderTabs();
    renderWeek();
    scrollWeekToDay((today || DAYS[0]).id);
    renderAgenda({ animate: false });
    syncCalendarOnDayChange();
    lastStateKey = currentStateKey();
  }

  const stateKey = currentStateKey();
  if (stateKey !== lastStateKey) {
    lastStateKey = stateKey;
    renderToday({ animate: false });
    if (today && selectedDayId === today.id) {
      renderAgenda({ animate: false });
    }
  }

  updateLive();
  updateWeekNow();
}

function startClock() {
  if (clockTimer) clearInterval(clockTimer);
  clockTimer = window.setInterval(tickLive, 1000);

  // When returning to the tab or unlocking the iPhone, update right away
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tickLive();
  });
  window.addEventListener('focus', tickLive);
  window.addEventListener('pageshow', tickLive);
}

function renderTabs() {
  els.tabs.innerHTML = DAYS.map((day) => {
    const isToday = Boolean(today && today.id === day.id);
    const count = isToday && todayCtx.isOverride ? todayCtx.list.length : sessionsByDay.get(day.id).length;
    const isSelected = day.id === selectedDayId;
    const countLabel = plural(count, 'class', 'classes');

    return `
      <button
        type="button"
        class="tab${isToday ? ' is-today' : ''}"
        role="tab"
        id="tab-${day.id}"
        aria-controls="agendaPanel"
        aria-selected="${isSelected}"
        aria-label="${day.name}${isToday ? ', today' : ''}, ${countLabel}"
        tabindex="${isSelected ? '0' : '-1'}"
        data-day="${day.id}"
      ><span class="tab__name"><span class="tab__long">${day.name}</span><span class="tab__short" aria-hidden="true">${day.short}</span></span><span class="tab__meta" aria-hidden="true">${isToday ? `Today · ${countLabel}` : countLabel}</span></button>
    `;
  }).join('');
}

function renderWeek() {
  const liveDayId = today && todayCtx.effectiveDayId === today.id && !todayCtx.isOverride && todayCtx.list.length
    ? today.id
    : null;

  const headCells = DAYS.map((day, dayIndex) => {
    const classes = ['week-head__day'];
    if (today && today.id === day.id) classes.push('is-today');
    if (day.id === selectedDayId) classes.push('is-selected');
    return `<div class="${classes.join(' ')}" data-day="${day.id}" style="grid-column: ${dayIndex + 2}"><span class="week-head__label">${day.name}</span></div>`;
  }).join('');

  const timeLabels = HOURS.map((hour) => {
    const topPct = ((hour * 60 - GRID_START) / GRID_SPAN) * 100;
    return `<span class="time-axis__label" style="top: ${topPct.toFixed(3)}%">${formatHour(hour)}</span>`;
  }).join('');

  let blockIndex = 0;

  const columns = DAYS.map((day, dayIndex) => {
    const isLiveDay = day.id === liveDayId;
    const blocks = sessionsByDay.get(day.id).map((session) => {
      const { course, meeting } = session;
      const isOnline = Boolean(meeting.online);
      const topPct = ((session.startMin - GRID_START) / GRID_SPAN) * 100;
      const heightPct = (session.duration / GRID_SPAN) * 100;
      const roomy = session.duration >= 100;
      const floor = floorOf(meeting);
      const place = shortPlaceOf(meeting);
      const blockClasses = ['class-block'];
      if (roomy) blockClasses.push('is-roomy');
      if (isLiveDay) {
        if (session.endMin <= nowMinutes) blockClasses.push('is-past');
        else if (session.startMin <= nowMinutes) blockClasses.push('is-now');
      }

      const whereAria = isOnline
        ? 'online'
        : `${floor === null ? '' : `floor ${floor}, `}room ${meeting.room}, ${meeting.building}`;
      const ariaLabel = `${course.code}, ${course.title}. ${day.name}, from ${formatTime(session.startMin)} to ${formatTime(session.endMin)}, ${whereAria}. View day details.`;
      const tooltip = `${course.code} · ${course.title} — ${formatTimeRange(session.startMin, session.endMin)} · ${placeOf(meeting)}`;

      return `
        <button
          type="button"
          class="${blockClasses.join(' ')}"
          data-course="${course.id}"
          data-day="${day.id}"
          data-start="${session.startMin}"
          data-end="${session.endMin}"
          style="top: calc(${topPct.toFixed(3)}% + 1px); height: calc(${heightPct.toFixed(3)}% - 2px); --i: ${blockIndex++}"
          aria-label="${escapeHtml(ariaLabel)}"
          title="${escapeHtml(tooltip)}"
        ><span class="class-block__code">${course.code}</span><span class="class-block__title">${escapeHtml(course.title)}</span><span class="class-block__time">${formatBlockRange(session.startMin, session.endMin)}</span><span class="class-block__place">${place}</span>${roomy ? `<span class="class-block__icon" aria-hidden="true">${course.icon}</span>` : ''}</button>
      `;
    }).join('');

    const colClasses = ['day-col'];
    if (day.id === selectedDayId) colClasses.push('is-selected');
    if (today && today.id === day.id) colClasses.push('is-today');
    if (isLiveDay) colClasses.push('is-live-day');

    return `<div class="${colClasses.join(' ')}" data-day="${day.id}" style="grid-column: ${dayIndex + 2}">${blocks}${isLiveDay ? '<span class="now-line" aria-hidden="true"><span class="now-line__tag">Now</span></span>' : ''}</div>`;
  }).join('');

  els.weekBoard.innerHTML = `
    <div class="week-head" aria-hidden="true">
      <div class="week-head__gutter"></div>
      ${headCells}
    </div>
    <div class="week-body">
      <div class="grid-lines" aria-hidden="true"></div>
      <div class="time-axis" aria-hidden="true">${timeLabels}</div>
      ${columns}
    </div>
  `;

  updateWeekNow();
}

/** Move the "now" line and dim finished classes in today's column */
function updateWeekNow() {
  const col = els.weekBoard.querySelector('.day-col.is-live-day');
  if (!col) return;

  const nowMoment = secondsOfDay(now) / 60;
  const line = col.querySelector('.now-line');
  if (line) {
    const inside = nowMoment >= GRID_START && nowMoment <= GRID_END;
    line.hidden = !inside;
    if (inside) {
      const topPct = ((nowMoment - GRID_START) / GRID_SPAN) * 100;
      line.style.top = `${topPct.toFixed(3)}%`;
    }
  }

  col.querySelectorAll('.class-block').forEach((block) => {
    const start = Number(block.dataset.start);
    const end = Number(block.dataset.end);
    block.classList.toggle('is-past', nowMoment >= end);
    block.classList.toggle('is-now', nowMoment >= start && nowMoment < end);
  });
}

/**
 * When the week does not fit across (mobile or tablet), scroll the board
 * just enough so the given day's column is fully visible.
 * If it is already fully visible (or the week fits), do nothing.
 */
function scrollWeekToDay(dayId) {
  const scroller = els.weekScroll;
  if (!scroller) return;

  const overflow = scroller.scrollWidth - scroller.clientWidth;
  if (overflow <= 2) {
    if (scroller.scrollLeft !== 0) scroller.scrollLeft = 0;
    return;
  }

  const index = DAYS.findIndex((day) => day.id === dayId);
  if (index < 0) return;

  const axisEl = els.weekBoard.querySelector('.time-axis');
  const axisW = axisEl ? axisEl.offsetWidth : 0;
  const colW = (scroller.scrollWidth - axisW) / DAYS.length;
  const colLeft = index * colW;
  const colRight = colLeft + colW;
  const viewLeft = scroller.scrollLeft;
  const viewRight = viewLeft + (scroller.clientWidth - axisW);

  if (colLeft >= viewLeft - 1 && colRight <= viewRight + 1) return;

  const target = Math.max(0, Math.min(overflow, Math.round(colLeft)));
  scroller.scrollLeft = target;
}

function renderAgenda({ animate = true } = {}) {
  const day = DAY_MAP.get(selectedDayId);
  const isToday = Boolean(today && today.id === day.id);
  // The "today" agenda always reflects the effective schedule:
  // day off, closure, recess or schedule change (e.g. a Thursday with a Wednesday schedule).
  const overrideTo = isToday && todayCtx.isOverride ? todayCtx.effectiveDayId : null;
  const list = isToday ? todayCtx.list : sessionsByDay.get(selectedDayId);
  const total = list.reduce((sum, s) => sum + s.duration, 0);

  const summary = list.length
    ? `${plural(list.length, 'class', 'classes')} · ${formatTimeRange(list[0].startMin, list[list.length - 1].endMin)} · ${formatDuration(total)}`
    : 'No classes';
  const overrideTag = overrideTo
    ? ` <span class="agenda__tag agenda__tag--override">${DAY_MAP.get(overrideTo).name} schedule</span>`
    : '';
  const emptyText = isToday
    ? getNoticeState().primary
    : 'No classes scheduled for this day. Day off.';

  const content = list.length
    ? `
      <ol class="agenda__list${animate ? '' : ' no-anim'}">
        ${list.map((session, index) => `
          <li class="agenda__item" style="--i: ${index}">
            ${renderClassCard(session, { index, status: isToday ? statusFor(session, list) : null })}
          </li>
        `).join('')}
      </ol>
    `
    : `<p class="agenda__empty">${emptyText}</p>`;

  els.agenda.setAttribute('aria-labelledby', `tab-${day.id}`);
  els.agenda.innerHTML = `
    <div class="agenda__head">
      <h3 class="agenda__day">${day.name}${isToday ? ' <span class="agenda__tag">Today</span>' : ''}${overrideTag}</h3>
      <p class="agenda__summary">${summary}</p>
    </div>
    ${content}
  `;
}

/* ------------------------------ */
/* 5c. Class status and key dates */
/* ------------------------------ */

/** Spoken summary of a day's classes: "2 classes: PHY 2002 at 9:05 AM and MTH 2009 at 10:45 AM" */
function classesBrief(list) {
  const groups = [];
  for (const session of list) {
    let group = groups.find((g) => g.course.id === session.course.id);
    if (!group) {
      group = { course: session.course, times: [] };
      groups.push(group);
    }
    group.times.push(formatTime(session.startMin));
  }
  const parts = groups.map((g) => `${g.course.code} at ${g.times.join(' and ')}`);
  return `${plural(list.length, 'class', 'classes')}: ${parts.join(' and ')}`;
}

/** Tomorrow notice: if there are classes, which ones and at what time; if not, why not */
function getNextDayInfo() {
  const date = addDays(now, 1);
  const iso = isoDate(date);
  const ctx = getDaySchedule(date);
  const dateLong = formatIsoLong(iso);
  const classes = ctx.list;

  if (classes.length) {
    const override = ctx.isOverride
      ? `${DAY_MAP.get(ctx.effectiveDayId).name} schedule: `
      : '';
    return {
      hasClasses: true,
      tone: 'normal',
      title: `Tomorrow, ${dateLong}, you have ${plural(classes.length, 'class', 'classes')}.`,
      detail: `${override}${classesBrief(classes)}.`,
    };
  }

  const title = `Tomorrow, ${dateLong}, you have no classes.`;

  if (iso < TERM.firstDay) {
    return {
      hasClasses: false,
      tone: 'neutral',
      title,
      detail: `The semester starts on ${formatIsoLong(TERM.firstDay)}.`,
    };
  }

  if (ctx.closedEv) {
    return {
      hasClasses: false,
      tone: 'closed',
      title,
      detail: 'The college is closed (College Closed).',
    };
  }

  if (ctx.recessEv) {
    const detail = iso === calStart(ctx.recessEv)
      ? `Spring recess begins: ${formatRangeSentence(ctx.recessEv)}.`
      : 'Spring recess.';
    return { hasClasses: false, tone: 'info', title, detail };
  }

  if (ctx.noClassEv) {
    return {
      hasClasses: false,
      tone: 'off',
      title,
      detail: 'No Classes Scheduled.',
    };
  }

  if (ctx.finalsEv) {
    const detail = iso === calStart(ctx.finalsEv)
      ? `Final exams begin (through ${formatIsoLong(calEnd(ctx.finalsEv))}): no regular classes.`
      : 'Final exams: no regular classes.';
    return { hasClasses: false, tone: 'info', title, detail };
  }

  if (iso > TERM.lastDay) {
    return {
      hasClasses: false,
      tone: 'neutral',
      title,
      detail: `The semester ended on ${formatIsoLong(TERM.lastDay)}.`,
    };
  }

  return { hasClasses: false, tone: 'off', title, detail: 'Day off: no classes scheduled.' };
}

function renderNextDay() {
  if (!els.nextDay || !els.nextDayTitle || !els.nextDayDetail) return;
  const info = getNextDayInfo();
  const tomorrowIso = isoDate(addDays(now, 1));
  const canOpen = isIsoInCalendarRange(tomorrowIso);
  els.nextDay.dataset.tone = info.tone;
  els.nextDay.dataset.has = String(info.hasClasses);
  els.nextDayTitle.textContent = info.title;
  els.nextDayDetail.textContent = info.detail;
  els.nextDay.disabled = !canOpen;
  const baseLabel = `${info.title} ${info.detail}`.trim();
  els.nextDay.setAttribute('aria-label', canOpen ? `${baseLabel} Open in the calendar.` : baseLabel);
  els.nextDay.title = canOpen ? 'View that day in the calendar' : '';
}

/** What to announce today: normal day, no classes, special schedule, recess, etc. */
function getNoticeState() {
  const ctx = todayCtx;
  const iso = ctx.iso;

  if (iso < TERM.firstDay) {
    return {
      kind: 'before',
      tone: 'normal',
      badge: 'Upcoming start',
      primary: `Spring semester classes begin on ${formatIsoLong(TERM.firstDay)}.`,
    };
  }

  if (ctx.closedEv) {
    return {
      kind: 'closed',
      tone: 'closed',
      badge: 'College closed',
      primary: 'No classes today: the college is closed.',
    };
  }

  if (ctx.recessEv) {
    const start = calStart(ctx.recessEv);
    const end = calEnd(ctx.recessEv);
    const primary = iso === start
      ? `Spring recess: no classes ${formatRangeSentence(ctx.recessEv)}.`
      : `No classes today for spring recess (through ${formatIsoLong(end)}).`;
    return { kind: 'recess', tone: 'info', badge: 'Spring recess', primary };
  }

  if (ctx.noClassEv) {
    return {
      kind: 'noclasses',
      tone: 'off',
      badge: 'No classes',
      primary: 'No classes scheduled today (No Classes Scheduled).',
    };
  }

  if (ctx.finalsEv) {
    const start = calStart(ctx.finalsEv);
    const end = calEnd(ctx.finalsEv);
    const primary = iso === start
      ? `Final exams ${formatRangeSentence(ctx.finalsEv)}: no regular classes.`
      : `Final exams in progress (through ${formatIsoLong(end)}): no regular classes.`;
    return { kind: 'finals', tone: 'info', badge: 'Final exams', primary };
  }

  if (iso > TERM.lastDay) {
    return {
      kind: 'ended',
      tone: 'ended',
      badge: 'Semester ended',
      primary: `The semester ended on ${formatIsoLong(TERM.lastDay)}.`,
    };
  }

  if (ctx.scheduleEv) {
    const target = DAY_MAP.get(ctx.scheduleEv.follows);
    return {
      kind: 'schedule',
      tone: 'info',
      badge: 'Special schedule',
      primary: `Today, classes follow the ${target ? target.name : 'indicated day'} schedule.`,
    };
  }

  if (ctx.weekday && ctx.list.length) {
    return {
      kind: 'normal',
      tone: 'normal',
      badge: 'Class day',
      primary: 'Classes are running as usual today.',
    };
  }

  return {
    kind: 'free',
    tone: 'off',
    badge: 'No classes',
    primary: 'No classes scheduled today.',
  };
}

/** Short data that goes with the notice: today, next day off and next key date */
function buildNoticeChips(kind) {
  const ctx = todayCtx;
  const iso = ctx.iso;
  const chips = [];
  const push = (label, text, targetIso = null) => chips.push({ label, text, iso: targetIso });

  if (kind === 'schedule') {
    if (ctx.list.length) {
      push("Today's classes", ctx.list.map((s) => s.course.code).join(' and '), iso);
    }
  }

  const todaysKey = ctx.evs.filter((ev) => ev.kind === 'deadline' || ev.kind === 'milestone');
  for (const ev of todaysKey) {
    push('Today', ev.short || ev.title, iso);
  }

  if (kind === 'before') {
    push('Classes start', formatIsoShort(TERM.firstDay), TERM.firstDay);
  }

  const isOffDay = kind === 'closed' || kind === 'noclasses' || kind === 'recess' || kind === 'finals' || kind === 'free';
  if (isOffDay) {
    const next = nextClassAfter(now);
    if (next) {
      const swap = next.ctx.isOverride
        ? ` · ${DAY_MAP.get(next.ctx.effectiveDayId).name} schedule`
        : '';
      push('Next class day', `${formatIsoShort(isoDate(next.date))}${swap}`, isoDate(next.date));
    }
  }

  // Before the semester starts there is no point announcing the first day off
  if (kind !== 'before' && kind !== 'ended') {
    const nextOff = ACADEMIC_CALENDAR.find((ev) => OFF_KINDS.includes(ev.kind) && calStart(ev) > iso);
    if (nextOff) {
      push('Next day without classes', `${formatIsoShort(calStart(nextOff))} · ${nextOff.short || nextOff.title}`, calStart(nextOff));
    }
  }

  const nextKey = ACADEMIC_CALENDAR.find((ev) => !OFF_KINDS.includes(ev.kind) && calStart(ev) > iso);
  if (nextKey) {
    push('Next key date', `${formatIsoShort(calStart(nextKey))} · ${nextKey.short || nextKey.title}`, calStart(nextKey));
  }

  return chips;
}

/** Full list of semester dates, grouped by month */
function renderCalendarList() {
  const iso = todayCtx.iso;
  const nextUpcoming = ACADEMIC_CALENDAR.find((ev) => calStart(ev) > iso) || null;
  const groups = [];

  for (const ev of ACADEMIC_CALENDAR) {
    const start = calStart(ev);
    const end = calEnd(ev);
    const key = start.slice(0, 7);
    let group = groups.find((g) => g.key === key);
    if (!group) {
      const d = parseIsoDate(start);
      group = {
        key,
        label: `${capitalize(MONTHS_LONG[d.getMonth()])} ${d.getFullYear()}`,
        items: [],
      };
      groups.push(group);
    }
    group.items.push({ ev, start, end });
  }

  const sections = groups.map((group) => {
    const rows = group.items.map(({ ev, start, end }) => {
      const s = parseIsoDate(start);
      const e = parseIsoDate(end);
      const isRange = start !== end;
      const isToday = start <= iso && iso <= end;
      const isNext = nextUpcoming === ev;
      const isPast = end < iso;
      const classes = ['cal-item'];
      if (isPast) classes.push('is-past');
      if (isToday) classes.push('is-today');
      if (isNext) classes.push('is-next');

      const dayLabel = isRange ? `${s.getDate()}–${e.getDate()}` : String(s.getDate());
      const dateLabel = isRange ? formatRangeSentence(ev) : formatIsoLong(start);
      const pill = isToday
        ? '<span class="cal-item__pill cal-item__pill--today">Today</span>'
        : (isNext ? '<span class="cal-item__pill cal-item__pill--next">Next</span>' : '');
      const detail = ev.detail
        ? `<p class="cal-item__detail">${escapeHtml(ev.detail)}</p>`
        : '';

      return `
        <li class="${classes.join(' ')}" data-kind="${ev.kind}">
          <span class="cal-item__tile" aria-hidden="true"><span class="cal-item__wd">${WEEKDAYS_SHORT[s.getDay()]}</span><span class="cal-item__day">${dayLabel}</span></span>
          <div class="cal-item__body">
            <p class="cal-item__title"><span class="sr-only">${escapeHtml(dateLabel)}: </span><span>${escapeHtml(ev.title)}</span>${pill}</p>
            ${detail}
          </div>
        </li>
      `;
    }).join('');

    return `
      <section class="cal-month" aria-label="${escapeHtml(group.label)}">
        <h4 class="cal-month__label">${escapeHtml(group.label)}</h4>
        <ol class="cal-list">${rows}</ol>
      </section>
    `;
  }).join('');

  return `
    <div class="notice__dates-head">
      <h3 class="notice__dates-title">Academic calendar · Spring 2027</h3>
      <p class="notice__dates-note">Official Baruch College dates</p>
    </div>
    ${sections}
  `;
}

function applyNoticeOpen() {
  if (!els.noticeDates || !els.noticeToggle) return;
  els.noticeDates.hidden = !noticeOpen;
  els.noticeToggle.setAttribute('aria-expanded', String(noticeOpen));
  els.noticeToggle.classList.toggle('is-open', noticeOpen);
  if (els.noticeToggleLabel) {
    els.noticeToggleLabel.textContent = noticeOpen ? 'Hide dates' : 'Key dates';
  }

  // On first open, the list starts at what is coming up (today or the next event)
  // instead of January; if it was already scrolled, its position is respected.
  if (noticeOpen && els.noticeDates.scrollTop < 4) {
    const list = els.noticeDates;
    const item = list.querySelector('.cal-item.is-today, .cal-item.is-next');
    if (item) {
      const listRect = list.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const visibleBottom = listRect.top + list.clientHeight;
      if (itemRect.top < listRect.top || itemRect.bottom > visibleBottom) {
        const month = item.closest('.cal-month');
        const label = month ? month.querySelector('.cal-month__label') : null;
        const labelH = label ? label.offsetHeight : 0;
        list.scrollTop += itemRect.top - listRect.top - labelH - 6;
        if (list.scrollTop < 0) list.scrollTop = 0;
      }
    }
  }
}

function renderNotice() {
  if (!els.notice || !els.noticeDates) return;
  const state = getNoticeState();
  const chips = buildNoticeChips(state.kind);

  els.notice.dataset.tone = state.tone;
  els.noticeBadge.textContent = state.badge;
  els.noticePrimary.textContent = state.primary;
  renderNextDay();
  els.noticeMeta.innerHTML = chips.map(({ label, text, iso }) => {
    const inner = `<span class="notice__chip-label">${escapeHtml(label)}</span><span class="notice__chip-text">${escapeHtml(text)}</span>`;
    if (!iso) return `<span class="notice__chip">${inner}</span>`;
    const aria = `${label}: ${text}. View in the calendar`;
    return `<button type="button" class="notice__chip notice__chip--link" data-iso="${iso}" title="View in the calendar" aria-label="${escapeHtml(aria)}">${inner}</button>`;
  }).join('');
  els.noticeDates.innerHTML = renderCalendarList();
  if (els.noticeCount) els.noticeCount.textContent = String(ACADEMIC_CALENDAR.length);
  applyNoticeOpen();
}

/* ------------------------------ */
/* 5d. Semester calendar          */
/* ------------------------------ */

const EVENT_KIND_LABELS = {
  deadline: 'Key date',
  milestone: 'Milestone',
  noclasses: 'No classes',
  closed: 'College closed',
  recess: 'Spring recess',
  finals: 'Final exams',
  schedule: 'Special schedule',
};

function clampCalendarMonth(idx) {
  return Math.min(CAL_LAST_MONTH_IDX, Math.max(CAL_FIRST_MONTH_IDX, idx));
}

function isMonthInCalendarRange(idx) {
  return idx >= CAL_FIRST_MONTH_IDX && idx <= CAL_LAST_MONTH_IDX;
}

function calendarIndexOfIso(iso) {
  const date = parseIsoDate(iso);
  return date.getFullYear() * 12 + date.getMonth();
}

function isIsoInCalendarRange(iso) {
  return isMonthInCalendarRange(calendarIndexOfIso(iso));
}

function currentMonthIndex() {
  return now.getFullYear() * 12 + now.getMonth();
}

function initCalendarState() {
  const current = currentMonthIndex();
  calMonthIdx = clampCalendarMonth(current);
  calSelectedIso = isMonthInCalendarRange(current) ? todayCtx.iso : null;
  calAuto = true;
}

/** Day classification for the calendar: class day, free, closed, recess, finals… */
function getCalendarDayKind(ctx) {
  const iso = ctx.iso;
  const count = ctx.list.length;

  if (ctx.closedEv) {
    return {
      id: 'closed',
      tone: 'closed',
      label: 'Closed',
      shortLabel: 'Closed',
      badge: 'College closed',
      full: 'College closed',
      hasClasses: false,
    };
  }
  if (ctx.recessEv) {
    return {
      id: 'recess',
      tone: 'info',
      label: 'Recess',
      shortLabel: 'Recess',
      badge: 'Spring recess',
      full: 'Spring recess (no classes)',
      hasClasses: false,
    };
  }
  if (ctx.noClassEv) {
    return {
      id: 'noclasses',
      tone: 'off',
      label: 'No classes',
      badge: 'No classes',
      full: 'No classes scheduled',
      hasClasses: false,
    };
  }
  if (ctx.finalsEv) {
    return {
      id: 'finals',
      tone: 'info',
      label: 'Finals',
      shortLabel: 'Final',
      badge: 'Final exams',
      full: 'Final exams (no regular classes)',
      hasClasses: false,
    };
  }
  if (iso < TERM.firstDay) {
    return {
      id: 'before',
      tone: 'muted',
      label: 'No classes',
      badge: 'Before the semester',
      full: 'Before the semester',
      hasClasses: false,
    };
  }
  if (iso > TERM.lastDay) {
    return {
      id: 'after',
      tone: 'muted',
      label: 'No classes',
      badge: 'Semester ended',
      full: 'Semester ended',
      hasClasses: false,
    };
  }
  if (ctx.effectiveDayId) {
    if (ctx.isOverride) {
      const target = DAY_MAP.get(ctx.effectiveDayId);
      const targetName = target ? target.name : 'another day';
      const short = target ? target.short : 'Special';
      return {
        id: 'override',
        tone: 'info',
        label: `${short} schedule`,
        shortLabel: `${short} sch.`,
        badge: `${targetName} schedule`,
        full: `Classes follow a ${targetName} schedule`,
        hasClasses: true,
      };
    }
    return {
      id: 'classes',
      tone: 'normal',
      label: plural(count, 'class', 'classes'),
      badge: plural(count, 'class', 'classes'),
      full: plural(count, 'class', 'classes'),
      hasClasses: true,
    };
  }
  return {
    id: 'free',
    tone: 'muted',
    label: 'Free',
    badge: 'Day off',
    full: 'Day off',
    hasClasses: false,
  };
}

function calendarCourseCodes(list) {
  return [...new Set(list.map((s) => s.course.code))];
}

function buildCalendarAria(ctx, kind) {
  const parts = [];
  if (ctx.iso === todayCtx.iso) parts.push('Today');
  parts.push(capitalize(formatIsoLong(ctx.iso)));

  let desc = kind.full;
  if (ctx.list.length) {
    desc += `: ${calendarCourseCodes(ctx.list).join(' and ')}`;
  }
  parts.push(desc);

  const keyEvents = ctx.evs.filter((ev) => ev.kind === 'deadline' || ev.kind === 'milestone');
  if (keyEvents.length) parts.push(keyEvents.map((ev) => ev.title).join('; '));
  return `${parts.join('. ')}.`;
}

function calendarMonthKey() {
  return `${Math.floor(calMonthIdx / 12)}-${String((calMonthIdx % 12) + 1).padStart(2, '0')}`;
}

function renderCalendarGrid() {
  const year = Math.floor(calMonthIdx / 12);
  const month = calMonthIdx % 12;
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const totalDays = new Date(year, month + 1, 0).getDate();
  const monthKey = calendarMonthKey();
  const todayIso = todayCtx.iso;
  const focusIso = calSelectedIso && calSelectedIso.slice(0, 7) === monthKey
    ? calSelectedIso
    : (todayIso.slice(0, 7) === monthKey ? todayIso : `${monthKey}-01`);

  const cells = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push('<li class="month-day month-day--empty" aria-hidden="true"></li>');
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(year, month, day);
    const iso = isoDate(date);
    const ctx = getDaySchedule(date);
    const kind = getCalendarDayKind(ctx);
    const isToday = iso === todayIso;
    const isSelected = iso === calSelectedIso;
    const isPast = iso < todayIso;
    const hasKeyEvent = ctx.evs.some((ev) => ev.kind === 'deadline' || ev.kind === 'milestone');
    const dayCourses = [];
    for (const session of ctx.list) {
      if (!dayCourses.some((course) => course.id === session.course.id)) dayCourses.push(session.course);
    }
    const coursesMarkup = kind.hasClasses && dayCourses.length
      ? `<span class="day-cell__courses" aria-hidden="true">${dayCourses.map((course, index) => `${index ? '<span class="day-cell__sep">·</span>' : ''}<span class="day-cell__course" data-course="${course.id}">${escapeHtml(course.code.split(' ')[0])}</span>`).join('')}</span>`
      : '';
    const aria = buildCalendarAria(ctx, kind);
    const classes = ['day-cell', `day-cell--${kind.id}`];
    if (isToday) classes.push('is-today');
    if (isPast) classes.push('is-past');

    cells.push(`
      <li class="month-day">
        <button
          type="button"
          class="${classes.join(' ')}"
          data-iso="${iso}"
          data-kind="${kind.id}"
          data-tone="${kind.tone}"
          aria-pressed="${isSelected}"
          aria-label="${escapeHtml(aria)}"
          title="${escapeHtml(aria)}"
          tabindex="${iso === focusIso ? '0' : '-1'}"
        >
          <span class="day-cell__top">
            <span class="day-cell__num">${day}</span>
            <span class="day-cell__flags" aria-hidden="true">
              ${isToday ? '<span class="day-cell__today">Today</span>' : ''}
              ${hasKeyEvent ? '<span class="day-cell__event"></span>' : ''}
            </span>
          </span>
          <span class="day-cell__status"><span class="day-cell__status-long">${kind.label}</span><span class="day-cell__status-short">${kind.shortLabel || kind.label}</span></span>
          ${coursesMarkup}
        </button>
      </li>
    `);
  }

  els.calGrid.innerHTML = cells.join('');
  els.calGrid.setAttribute('aria-label', `Days of ${formatMonthYear(year, month)}. Use the arrow keys to move between days.`);
  els.calMonthLabel.textContent = formatMonthYear(year, month);
}

function selectCalendarDay(iso) {
  calSelectedIso = iso;
  els.calGrid.querySelectorAll('.day-cell').forEach((btn) => {
    const active = btn.dataset.iso === iso;
    btn.setAttribute('aria-pressed', String(active));
    btn.tabIndex = active ? 0 : -1;
  });
  renderCalendarDetail();
}

function renderCalendarDetail() {
  if (!els.calDetail) return;
  const iso = calSelectedIso;

  if (!iso) {
    els.calDetail.innerHTML = `
      <div class="cal-detail__empty">
        <p class="cal-detail__empty-title">Tap a day to see the details.</p>
        <p class="cal-detail__empty-text">You'll see whether there are classes, at what time, in which room, and which academic calendar dates fall on that day.</p>
      </div>
    `;
    return;
  }

  const ctx = getDaySchedule(parseIsoDate(iso));
  const kind = getCalendarDayKind(ctx);
  const isToday = iso === todayCtx.iso;
  const list = ctx.list;
  const total = list.reduce((sum, s) => sum + s.duration, 0);

  let summary = '';
  if (list.length) {
    const range = formatTimeRange(list[0].startMin, list[list.length - 1].endMin);
    if (ctx.isOverride) {
      const target = DAY_MAP.get(ctx.effectiveDayId);
      summary = `Classes this day follow the ${target.name} schedule: ${plural(list.length, 'class', 'classes')} · ${range} (${formatDuration(total)}).`;
    } else {
      summary = `${plural(list.length, 'class', 'classes')} · ${range} · ${formatDuration(total)}.`;
    }
  } else if (kind.id === 'closed') {
    summary = 'The college is closed: no classes.';
  } else if (kind.id === 'recess') {
    summary = `Spring recess: no classes ${formatRangeSentence(ctx.recessEv)}.`;
  } else if (kind.id === 'noclasses') {
    summary = 'No classes scheduled (No Classes Scheduled).';
  } else if (kind.id === 'finals') {
    summary = `Final exams ${formatRangeSentence(ctx.finalsEv)}: no regular classes.`;
  } else if (kind.id === 'before') {
    summary = `Before the semester. Classes start on ${formatIsoLong(TERM.firstDay)}.`;
  } else if (kind.id === 'after') {
    summary = `The semester ended on ${formatIsoLong(TERM.lastDay)}.`;
  } else {
    summary = 'Day off: no classes scheduled.';
  }

  const classesMarkup = list.length ? `
    <ul class="cal-classes" aria-label="Classes this day">
      ${list.map((session) => {
        const { course, meeting } = session;
        return `
          <li class="cal-class" data-course="${course.id}">
            <span class="cal-class__bar" aria-hidden="true"></span>
            <span class="cal-class__main">
              <span class="cal-class__code">${course.code}</span>
              <span class="cal-class__name">${escapeHtml(course.title)}</span>
            </span>
            <span class="cal-class__meta">
              <span class="cal-class__time">${formatBlockRange(session.startMin, session.endMin)}</span>
              <span class="cal-class__place">${placeOf(meeting)}</span>
            </span>
          </li>
        `;
      }).join('')}
    </ul>
  ` : '';

  const eventsMarkup = ctx.evs.length ? `
    <div class="cal-events">
      <p class="cal-events__title">Academic calendar</p>
      <ul class="cal-events__list">
        ${ctx.evs.map((ev) => `
          <li class="cal-event" data-kind="${ev.kind}">
            <span class="cal-event__tag">${EVENT_KIND_LABELS[ev.kind] || 'Event'}</span>
            <div class="cal-event__body">
              <p class="cal-event__title">${escapeHtml(ev.title)}</p>
              ${ev.detail ? `<p class="cal-event__detail">${escapeHtml(ev.detail)}</p>` : ''}
            </div>
          </li>
        `).join('')}
      </ul>
    </div>
  ` : '';

  els.calDetail.innerHTML = `
    <div class="cal-detail__head">
      <div class="cal-detail__heading">
        <p class="cal-detail__kicker">Day details</p>
        <h4 class="cal-detail__title">${capitalize(formatIsoLong(iso))}${isToday ? ' <span class="cal-detail__tag">Today</span>' : ''}</h4>
      </div>
      <span class="cal-detail__badge" data-tone="${kind.tone}">${escapeHtml(kind.badge)}</span>
    </div>
    <p class="cal-detail__summary">${escapeHtml(summary)}</p>
    ${classesMarkup}
    ${eventsMarkup}
  `;
}

/** "Week 2 of 18 · 93% of the semester ahead" (or before/after the semester) */
function semesterProgressMarkup() {
  const iso = todayCtx.iso;
  const first = TERM.firstDay;
  const last = TERM.lastDay;
  const totalDays = daysFromTo(first, last) + 1;
  const totalWeeks = Math.ceil(totalDays / 7);

  let html = '';
  if (iso < first) {
    html = `Starts on <strong>${formatIsoLong(first)}</strong> · <strong>100%</strong> ahead`;
  } else if (iso > last) {
    html = `Ended on <strong>${formatIsoLong(last)}</strong>`;
  } else {
    const elapsed = daysFromTo(first, iso) + 1;
    const remainingPct = Math.round(((totalDays - elapsed) / totalDays) * 100);
    const week = Math.min(totalWeeks, Math.floor((elapsed - 1) / 7) + 1);
    if (iso === last) {
      html = `Week <strong>${week}</strong> of ${totalWeeks} · <strong>last day</strong> of the semester`;
    } else {
      html = `Week <strong>${week}</strong> of ${totalWeeks} · <strong>${remainingPct}%</strong> of the semester ahead`;
    }
  }

  return `<p class="cal-semester"><span class="cal-semester__kicker">Semester</span> <span class="cal-semester__text">${html}</span></p>`;
}

function renderCalendarOverview() {
  if (!els.calOverview) return;
  const year = Math.floor(calMonthIdx / 12);
  const month = calMonthIdx % 12;
  const monthName = MONTHS_LONG[month];
  const totalDays = new Date(year, month + 1, 0).getDate();
  const currentIdx = currentMonthIndex();
  const todayDate = now.getDate();
  const isCurrent = calMonthIdx === currentIdx;
  const isFuture = calMonthIdx > currentIdx;

  let withClasses = 0;
  let withoutClasses = 0;
  let aheadWithClasses = 0;
  let aheadWithoutClasses = 0;

  for (let day = 1; day <= totalDays; day += 1) {
    const ctx = getDaySchedule(new Date(year, month, day));
    const kind = getCalendarDayKind(ctx);
    if (kind.hasClasses) withClasses += 1;
    else withoutClasses += 1;
    if (isCurrent && day > todayDate) {
      if (kind.hasClasses) aheadWithClasses += 1;
      else aheadWithoutClasses += 1;
    }
  }

  let eyebrow = '';
  let lead = '';
  let sub = '';
  let progress = 0;

  if (isCurrent) {
    const daysLeft = totalDays - todayDate;
    eyebrow = `Current month · Day ${todayDate} of ${totalDays}`;
    progress = Math.round((todayDate / totalDays) * 100);
    if (daysLeft === 0) {
      lead = `Today is the <strong>last day</strong> of ${monthName}.`;
      sub = `In ${monthName}: <strong>${plural(withClasses, 'day', 'days')}</strong> with classes and <strong>${withoutClasses}</strong> without classes.`;
    } else {
      lead = daysLeft === 1
        ? `There is <strong>1 day</strong> left in ${monthName}.`
        : `There are <strong>${daysLeft} days</strong> left in ${monthName}.`;
      sub = `Ahead: <strong>${plural(aheadWithClasses, 'day', 'days')}</strong> with classes and <strong>${aheadWithoutClasses}</strong> without classes.`;
    }
  } else if (isFuture) {
    const firstIso = isoDate(new Date(year, month, 1));
    const daysUntil = daysFromTo(todayCtx.iso, firstIso);
    eyebrow = 'Future month';
    progress = 0;
    lead = daysUntil === 1
      ? `${capitalize(monthName)} starts <strong>tomorrow</strong>.`
      : `<strong>${daysUntil} days</strong> until ${monthName}.`;
    sub = `In ${monthName}: <strong>${plural(withClasses, 'day', 'days')}</strong> with classes and <strong>${withoutClasses}</strong> without classes.`;
  } else {
    eyebrow = 'Past month';
    progress = 100;
    lead = `${capitalize(monthName)} is over.`;
    sub = `It had <strong>${plural(withClasses, 'day', 'days')}</strong> with classes and <strong>${withoutClasses}</strong> without classes.`;
  }

  const pct = Math.max(0, Math.min(100, progress));
  els.calOverview.innerHTML = `
    <div class="cal-overview__text">
      <p class="cal-overview__eyebrow">${eyebrow}</p>
      <p class="cal-overview__lead">${lead}</p>
      <p class="cal-overview__sub">${sub}</p>
    </div>
    <div class="cal-overview__meter" aria-hidden="true"><span style="width: ${pct}%"></span></div>
    ${semesterProgressMarkup()}
  `;
}

function milestoneState(start, end) {
  const iso = todayCtx.iso;
  if (iso < start) return 'future';
  if (iso > end) return 'past';
  return 'now';
}

function milestoneRelative(start, end, doneLabel) {
  const iso = todayCtx.iso;
  if (iso < start) {
    const diff = daysFromTo(iso, start);
    return diff === 1 ? '1 day left' : `${diff} days left`;
  }
  if (iso > end) return doneLabel;
  if (start === end) return 'Today';
  if (iso === start) return 'Starts today';
  if (iso === end) return 'Last day';
  return 'In progress';
}

function formatMilestoneDate(start, end = start) {
  const s = parseIsoDate(start);
  const e = parseIsoDate(end);
  if (start === end) {
    return `${WEEKDAYS_SHORT[s.getDay()]}, ${MONTHS_SHORT[s.getMonth()]} ${s.getDate()}`;
  }
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${MONTHS_SHORT[e.getMonth()]} ${s.getDate()}–${e.getDate()}`;
  }
  return `${MONTHS_SHORT[s.getMonth()]} ${s.getDate()} – ${MONTHS_SHORT[e.getMonth()]} ${e.getDate()}`;
}

function renderCalendarMilestones() {
  if (!els.calMilestones) return;
  const recessEv = ACADEMIC_CALENDAR.find((ev) => ev.kind === 'recess');
  const finalsEv = ACADEMIC_CALENDAR.find((ev) => ev.kind === 'finals');
  const items = [];

  if (recessEv) {
    items.push({
      label: 'Recess',
      sub: 'Spring recess',
      tone: 'info',
      start: calStart(recessEv),
      end: calEnd(recessEv),
      doneLabel: 'Ended',
    });
  }
  items.push({
    label: 'Classes end',
    sub: 'Last day of classes',
    tone: 'normal',
    start: TERM.lastClassDay,
    end: TERM.lastClassDay,
    doneLabel: 'Ended',
  });
  if (finalsEv) {
    items.push({
      label: 'Final exams',
      sub: 'No regular classes',
      tone: 'info',
      start: calStart(finalsEv),
      end: calEnd(finalsEv),
      doneLabel: 'Ended',
    });
  }
  items.push({
    label: 'Semester ends',
    sub: 'Last day of the term',
    tone: 'neutral',
    start: TERM.lastDay,
    end: TERM.lastDay,
    doneLabel: 'Ended',
  });

  els.calMilestones.innerHTML = items.map((item) => {
    const state = milestoneState(item.start, item.end);
    const rel = milestoneRelative(item.start, item.end, item.doneLabel);
    return `
      <li class="milestone" data-tone="${item.tone}" data-state="${state}">
        <div class="milestone__top">
          <span class="milestone__label">${escapeHtml(item.label)}</span>
          <span class="milestone__rel">${escapeHtml(rel)}</span>
        </div>
        <p class="milestone__date"><span class="milestone__when">${escapeHtml(formatMilestoneDate(item.start, item.end))}</span><span class="milestone__sub">${escapeHtml(item.sub)}</span></p>
      </li>
    `;
  }).join('');
}

function renderCalendar() {
  if (!els.calGrid) return;
  const current = currentMonthIndex();
  const canGoToday = isMonthInCalendarRange(current);

  if (els.calPrev) els.calPrev.disabled = calMonthIdx <= CAL_FIRST_MONTH_IDX;
  if (els.calNext) els.calNext.disabled = calMonthIdx >= CAL_LAST_MONTH_IDX;
  if (els.calToday) {
    els.calToday.disabled = !canGoToday;
    els.calToday.title = canGoToday ? '' : "Today is outside the semester calendar";
  }

  renderCalendarGrid();
  renderCalendarOverview();
  renderCalendarDetail();
  renderCalendarMilestones();
}

function shiftCalendarMonth(delta) {
  const next = clampCalendarMonth(calMonthIdx + delta);
  if (next === calMonthIdx) return;
  calAuto = false;
  calMonthIdx = next;
  calSelectedIso = next === currentMonthIndex() ? todayCtx.iso : null;
  renderCalendar();
}

function goToTodayCalendar() {
  const current = currentMonthIndex();
  if (!isMonthInCalendarRange(current)) return;
  calAuto = true;
  calMonthIdx = current;
  calSelectedIso = todayCtx.iso;
  renderCalendar();
}

/** Open the calendar on a specific day (from chips, the tomorrow notice or export) */
function openCalendarAt(iso) {
  if (!els.calGrid || !isIsoInCalendarRange(iso)) return false;
  const idx = calendarIndexOfIso(iso);
  calAuto = idx === currentMonthIndex() && iso === todayCtx.iso;
  calMonthIdx = idx;
  calSelectedIso = iso;
  renderCalendar();

  const panel = document.getElementById('calendar');
  if (panel) {
    panel.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }
  const cell = els.calGrid.querySelector(`.day-cell[data-iso="${iso}"]`);
  if (cell) cell.focus({ preventScroll: true });
  return true;
}

/** On day change: if the user did not move to another month, the calendar follows today */
function syncCalendarOnDayChange() {
  if (!els.calGrid) return;
  const current = currentMonthIndex();
  if (calAuto) {
    calMonthIdx = clampCalendarMonth(current);
    calSelectedIso = isMonthInCalendarRange(current) ? todayCtx.iso : null;
  }
  renderCalendar();
}

/* ------------------------------ */
/* 5e. Calendar export (.ics)     */
/* ------------------------------ */

const ICS_FILENAME = 'baruch-spring-2027-schedule.ics';
const ICS_UID_DOMAIN = 'baruch-schedule.local';

function icsEscape(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/** Fold a line at 75 UTF-8 octets as RFC 5545 requires (continuation with a space) */
function icsFold(line) {
  if (typeof TextEncoder === 'undefined') return line;
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const parts = [];
  let current = '';
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (bytes + size > limit && current) {
      parts.push(current);
      current = char;
      bytes = size;
    } else {
      current += char;
      bytes += size;
    }
  }
  if (current) parts.push(current);
  return parts.join('\r\n ');
}

function icsDay(iso) {
  return iso.replace(/-/g, '');
}

function icsDateTime(iso, minutes) {
  const h = String(Math.floor(minutes / 60)).padStart(2, '0');
  const m = String(minutes % 60).padStart(2, '0');
  return `${icsDay(iso)}T${h}${m}00`;
}

function icsNextDay(iso) {
  return icsDay(isoDate(addDays(parseIsoDate(iso), 1)));
}

function icsUtcStamp(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, 'Z').replace(/[-:]/g, '');
}

function icsEventLines({ uid, stamp, start, end, allDay = false, summary, description, location, transparent = false, alarm = '' }) {
  const lines = [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
  ];
  if (allDay) {
    lines.push(`DTSTART;VALUE=DATE:${icsDay(start)}`);
    lines.push(`DTEND;VALUE=DATE:${icsNextDay(end)}`);
  } else {
    lines.push(`DTSTART;TZID=America/New_York:${icsDateTime(start.iso, start.minutes)}`);
    lines.push(`DTEND;TZID=America/New_York:${icsDateTime(end.iso, end.minutes)}`);
  }
  lines.push(`SUMMARY:${icsEscape(summary)}`);
  if (description) lines.push(`DESCRIPTION:${icsEscape(description)}`);
  if (location) lines.push(`LOCATION:${icsEscape(location)}`);
  lines.push(`TRANSP:${transparent ? 'TRANSPARENT' : 'OPAQUE'}`);
  if (alarm) {
    lines.push('BEGIN:VALARM');
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${icsEscape(alarm)}`);
    lines.push('TRIGGER:PT0S');
    lines.push('END:VALARM');
  }
  lines.push('END:VEVENT');
  return lines;
}

/** Build the .ics calendar: real classes, academic dates and an evening reminder after days off */
function buildIcsText() {
  const stamp = icsUtcStamp(now);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Baruch Schedule//Spring 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Spring 2027 Schedule · Baruch College',
    'X-WR-CALDESC:Classes, no-class days and reminders for Spring 2027 at Baruch College',
    'X-WR-TIMEZONE:America/New_York',
    'BEGIN:VTIMEZONE',
    'TZID:America/New_York',
    'X-LIC-LOCATION:America/New_York',
    'BEGIN:DAYLIGHT',
    'TZOFFSETFROM:-0500',
    'TZOFFSETTO:-0400',
    'TZNAME:EDT',
    'DTSTART:19700308T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
    'END:DAYLIGHT',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:-0400',
    'TZOFFSETTO:-0500',
    'TZNAME:EST',
    'DTSTART:19701101T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
    'END:STANDARD',
    'END:VTIMEZONE',
  ];
  let classCount = 0;
  let reminderCount = 0;

  // 1. Academic calendar: key dates, closures, recess, finals and special schedules
  for (const ev of ACADEMIC_CALENDAR) {
    const start = calStart(ev);
    const end = calEnd(ev);
    lines.push(...icsEventLines({
      uid: `spring2027-${ev.kind}-${start}@${ICS_UID_DOMAIN}`,
      stamp,
      start,
      end,
      allDay: true,
      summary: ev.title,
      description: ev.detail || ev.title,
      transparent: true,
    }));
  }

  // 2. Classes: one per real session each day (includes schedule changes)
  const first = parseIsoDate(TERM.firstDay);
  const lastClass = parseIsoDate(TERM.lastClassDay);
  for (let date = first; date <= lastClass; date = addDays(date, 1)) {
    const ctx = getDaySchedule(date);
    if (!ctx.list.length) continue;
    const overrideNote = ctx.isOverride
      ? `Classes follow the ${DAY_MAP.get(ctx.effectiveDayId).name} schedule.\n`
      : '';
    for (const session of ctx.list) {
      const { course, meeting } = session;
      const isOnline = Boolean(meeting.online);
      const location = isOnline
        ? 'Online (synchronous)'
        : `${meeting.building} · Room ${meeting.room}`;
      const description = `${overrideNote}${course.code} · ${course.title}\n${formatTimeRange(session.startMin, session.endMin)} (${formatDuration(session.duration)})\n${placeOf(meeting)}\nSpring 2027 Schedule · Baruch College`;
      lines.push(...icsEventLines({
        uid: `spring2027-class-${ctx.iso}-${course.id}-${session.startMin}@${ICS_UID_DOMAIN}`,
        stamp,
        start: { iso: ctx.iso, minutes: session.startMin },
        end: { iso: ctx.iso, minutes: session.endMin },
        summary: `${course.code} ${course.title}`,
        description,
        location,
      }));
      classCount += 1;
    }
  }

  // 3. Reminder at 8:30 PM the night before each return to classes
  for (let date = first; date < lastClass; date = addDays(date, 1)) {
    const ctx = getDaySchedule(date);
    if (ctx.list.length) continue;
    const nextCtx = getDaySchedule(addDays(date, 1));
    if (!nextCtx.list.length) continue;
    const summary = nextCtx.list.length === 1
      ? 'Back to classes tomorrow · 1 class'
      : `Back to classes tomorrow · ${nextCtx.list.length} classes`;
    const detailLines = nextCtx.list.map((session) => `- ${session.course.code} · ${formatBlockRange(session.startMin, session.endMin)} · ${placeOf(session.meeting)}`);
    const description = `Tomorrow, ${formatIsoLong(nextCtx.iso)}: ${classesBrief(nextCtx.list)}.\n\n${detailLines.join('\n')}`;
    lines.push(...icsEventLines({
      uid: `spring2027-reminder-${ctx.iso}@${ICS_UID_DOMAIN}`,
      stamp,
      start: { iso: ctx.iso, minutes: 20 * 60 + 30 },
      end: { iso: ctx.iso, minutes: 20 * 60 + 45 },
      summary,
      description,
      transparent: true,
      alarm: 'Back to classes tomorrow',
    }));
    reminderCount += 1;
  }

  lines.push('END:VCALENDAR');
  return {
    text: `${lines.map(icsFold).join('\r\n')}\r\n`,
    classCount,
    reminderCount,
  };
}

function handleCalendarExport() {
  const { text, classCount, reminderCount } = buildIcsText();
  const blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = ICS_FILENAME;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);

  if (els.calExportStatus) {
    els.calExportStatus.textContent = `Downloaded ${ICS_FILENAME}: ${plural(classCount, 'class', 'classes')} and ${plural(reminderCount, 'reminder', 'reminders')}. Open it to add it to your calendar.`;
  }
}

/** Group classes by floor, then by room; keep online ones separate */
function buildFloors() {
  const byFloor = new Map();
  const onlineGroups = [];

  for (const course of COURSES) {
    const perRoom = new Map();
    const onlineMeetings = [];

    for (const meeting of course.meetings) {
      if (meeting.online) {
        onlineMeetings.push(meeting);
        continue;
      }
      const floor = floorOf(meeting);
      const key = `${floor}|${meeting.room}`;
      if (!perRoom.has(key)) perRoom.set(key, { floor, room: meeting.room, meetings: [] });
      perRoom.get(key).meetings.push(meeting);
    }

    for (const { floor, room, meetings } of perRoom.values()) {
      if (!byFloor.has(floor)) byFloor.set(floor, { floor, rooms: [] });
      byFloor.get(floor).rooms.push({ course, room, meetings });
    }

    if (onlineMeetings.length) onlineGroups.push({ course, meetings: onlineMeetings });
  }

  const floors = [...byFloor.values()].sort((a, b) => a.floor - b.floor);
  for (const floor of floors) {
    floor.rooms.sort((a, b) => a.room.localeCompare(b.room, 'en', { numeric: true }));
  }
  return { floors, onlineGroups };
}

function countSessions(items) {
  return items.reduce((sum, item) => sum + item.meetings.reduce((n, m) => n + m.days.length, 0), 0);
}

function meetingRowsMarkup(meetings) {
  return meetings.map((meeting) => `
    <li class="room__time-row">
      <span class="room__days">${joinShortDays(meeting.days)}</span>
      <span class="room__time">${timeRangeMarkup(toMinutes(meeting.start), toMinutes(meeting.end))}</span>
    </li>
  `).join('');
}

function renderRoomCard({ course, room, meetings }) {
  return `
    <article class="room" data-course="${course.id}">
      <p class="room__label">Room</p>
      <p class="room__num">${escapeHtml(room)}</p>
      <div class="room__course">
        <p class="room__course-head"><span class="course-code">${course.code}</span></p>
        <h4 class="room__title">${escapeHtml(course.title)}</h4>
      </div>
      <ul class="room__times">${meetingRowsMarkup(meetings)}</ul>
    </article>
  `;
}

function renderOnlineCard({ course, meetings }) {
  return `
    <article class="room room--online" data-course="${course.id}">
      <p class="room__label">Modality</p>
      <p class="room__num room__num--text">Online</p>
      <div class="room__course">
        <p class="room__course-head">
          <span class="course-code">${course.code}</span>
          <span class="badge badge--online">Synchronous</span>
        </p>
        <h4 class="room__title">${escapeHtml(course.title)}</h4>
      </div>
      <ul class="room__times">${meetingRowsMarkup(meetings)}</ul>
    </article>
  `;
}

function renderFloors() {
  const { floors, onlineGroups } = buildFloors();
  const parts = [];

  for (const { floor, rooms } of floors) {
    const uniqueRooms = new Set(rooms.map((r) => r.room)).size;
    parts.push(`
      <section class="floor" aria-labelledby="floor-title-${floor}">
        <header class="floor__head">
          <h3 class="floor__title" id="floor-title-${floor}">
            <span class="floor__kick">Floor</span>
            <span class="floor__num">${floor}</span>
          </h3>
          <p class="floor__meta">${plural(uniqueRooms, 'room', 'rooms')} · ${plural(countSessions(rooms), 'class', 'classes')} per week</p>
        </header>
        <div class="floor__rooms">${rooms.map(renderRoomCard).join('')}</div>
      </section>
    `);
  }

  if (onlineGroups.length) {
    parts.push(`
      <section class="floor floor--online" aria-labelledby="floor-title-online">
        <header class="floor__head">
          <h3 class="floor__title" id="floor-title-online">
            <span class="floor__kick">No room</span>
            <span class="floor__num floor__num--text">Online</span>
          </h3>
          <p class="floor__meta">${plural(onlineGroups.length, 'course', 'courses')} · ${plural(countSessions(onlineGroups), 'class', 'classes')} per week</p>
        </header>
        <div class="floor__rooms">${onlineGroups.map(renderOnlineCard).join('')}</div>
      </section>
    `);
  }

  els.floorsGrid.innerHTML = parts.join('');
}

function renderCourses() {
  els.coursesGrid.innerHTML = COURSES.map((course) => {
    const allOnline = course.meetings.every((m) => m.online);
    const badge = allOnline
      ? '<span class="badge badge--online">Online</span>'
      : '<span class="badge">In person</span>';

    const meetings = course.meetings.map((meeting) => `
      <li class="meeting">
        <div class="meeting__row">
          <span class="meeting__days">${joinDays(meeting.days)}</span>
          <span class="meeting__time">${formatTimeRange(meeting.start, meeting.end)}</span>
        </div>
        <span class="meeting__place">${meeting.online ? ICONS.globe : ICONS.pin} ${placeOf(meeting)}</span>
      </li>
    `).join('');

    return `
      <article class="course-card" data-course="${course.id}">
        <header class="course-card__head">
          <span class="course-card__icon" aria-hidden="true">${course.icon}</span>
          <div class="course-card__heading">
            <div class="course-card__code-row">
              <span class="course-code">${course.code}</span>
              ${badge}
            </div>
            <h3 class="course-card__title">${escapeHtml(course.title)}</h3>
          </div>
        </header>
        <ul class="course-card__meetings">${meetings}</ul>
      </article>
    `;
  }).join('');

  const inPerson = COURSES.length - onlineCourses;
  els.coursesSubtitle.textContent = `${plural(COURSES.length, 'course', 'courses')} · ${plural(inPerson, 'in person', 'in person')} · ${plural(onlineCourses, 'online', 'online')}`;
}

/* ------------------------------ */
/* 6. Day selection               */
/* ------------------------------ */

function updateSelectionUI() {
  els.tabs.querySelectorAll('.tab').forEach((tab) => {
    const isSelected = tab.dataset.day === selectedDayId;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  els.weekBoard.querySelectorAll('.week-head__day, .day-col').forEach((el) => {
    el.classList.toggle('is-selected', el.dataset.day === selectedDayId);
  });
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function scrollToAgenda() {
  els.agenda.closest('.panel').scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

function selectDay(dayId, options = {}) {
  if (!DAY_MAP.has(dayId)) return;

  selectedDayId = dayId;
  updateSelectionUI();
  renderAgenda();
  scrollWeekToDay(dayId);

  if (options.focusTab) {
    const tab = els.tabs.querySelector(`[data-day="${dayId}"]`);
    if (tab) tab.focus();
  }

  if (options.scrollToAgenda) {
    scrollToAgenda();
  }
}

/* ------------------------------ */
/* 7. Light / dark theme          */
/* ------------------------------ */

const THEME_COLORS = { dark: '#07080a', light: '#eeeae0' };

function applyTheme(theme, persist = false) {
  const next = theme === 'light' ? 'light' : 'dark';
  root.dataset.theme = next;

  if (els.themeMeta) {
    els.themeMeta.setAttribute('content', THEME_COLORS[next]);
  }

  // On installed iPhone: light status bar on dark theme and default on light theme
  if (els.appleStatusBar) {
    els.appleStatusBar.setAttribute('content', next === 'dark' ? 'black-translucent' : 'default');
  }

  if (els.themeToggle) {
    const label = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    els.themeToggle.setAttribute('aria-label', label);
    els.themeToggle.setAttribute('title', label);
  }

  if (persist) {
    try {
      localStorage.setItem('baruch-schedule-theme', next);
    } catch (e) { /* storage not available */ }
  }
}

function initTheme() {
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

  els.themeToggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  // Printing always uses the light theme to save ink
  let themeBeforePrint = null;
  window.addEventListener('beforeprint', () => {
    themeBeforePrint = root.dataset.theme;
    root.dataset.theme = 'light';
  });
  window.addEventListener('afterprint', () => {
    if (themeBeforePrint) root.dataset.theme = themeBeforePrint;
    themeBeforePrint = null;
  });
}

/* ------------------------------ */
/* 7b. Active link in the top bar */
/* ------------------------------ */

function initTopnavSpy() {
  const links = [...document.querySelectorAll('.topnav a[href^="#"]')];
  if (!links.length) return;
  const items = links
    .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter((item) => item.section);
  if (!items.length) return;

  let frame = null;
  const update = () => {
    frame = null;
    const rootStyles = getComputedStyle(document.documentElement);
    const scrollPad = parseFloat(rootStyles.scrollPaddingTop) || 0;
    const margins = items.map((item) => parseFloat(getComputedStyle(item.section).scrollMarginTop) || 0);
    // Slightly below where scrollIntoView lands (scroll-padding + scroll-margin)
    const offset = scrollPad + Math.max(0, ...margins) + 8;
    let current = null;
    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= offset) current = item;
      else break;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = items[items.length - 1];

    items.forEach((item) => {
      const active = item === current;
      item.link.classList.toggle('is-active', active);
      if (active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  };
  const request = () => {
    if (frame === null) frame = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}

/* ------------------------------ */
/* 8. Events and startup          */
/* ------------------------------ */

function bindEvents() {
  // "Today" button: returns to the today panel and focuses it
  els.todayJump.addEventListener('click', (event) => {
    event.preventDefault();
    els.today.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    els.today.focus({ preventScroll: true });
  });

  // Day tabs
  els.tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('.tab');
    if (!tab || tab.dataset.day === selectedDayId) return;
    selectDay(tab.dataset.day);
  });

  els.tabs.addEventListener('keydown', (event) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    const current = DAYS.findIndex((day) => day.id === selectedDayId);
    let next = current;

    if (event.key === 'ArrowRight') next = (current + 1) % DAYS.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + DAYS.length) % DAYS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = DAYS.length - 1;

    selectDay(DAYS[next].id, { focusTab: true });
  });

  // Weekly grid blocks: open their day's details
  els.weekBoard.addEventListener('click', (event) => {
    const block = event.target.closest('.class-block');
    if (!block) return;

    selectDay(block.dataset.day, { scrollToAgenda: true });
    els.agenda.focus({ preventScroll: true });
  });

  // Dropdown list of key semester dates
  if (els.noticeToggle && els.noticeDates) {
    els.noticeToggle.addEventListener('click', () => {
      noticeOpen = !noticeOpen;
      applyNoticeOpen();
    });

    els.notice.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && noticeOpen) {
        noticeOpen = false;
        applyNoticeOpen();
        els.noticeToggle.focus();
      }
    });
  }

  // Tomorrow notice and chips: open the calendar on that date
  if (els.nextDay) {
    els.nextDay.addEventListener('click', () => {
      openCalendarAt(isoDate(addDays(now, 1)));
    });
  }

  if (els.noticeMeta) {
    els.noticeMeta.addEventListener('click', (event) => {
      const chip = event.target.closest('.notice__chip--link');
      if (!chip || !chip.dataset.iso) return;
      openCalendarAt(chip.dataset.iso);
    });
  }

  // Export to .ics
  if (els.calExport) {
    els.calExport.addEventListener('click', handleCalendarExport);
  }

  // Semester calendar: months, day selection and arrow-key navigation
  if (els.calGrid) {
    els.calPrev.addEventListener('click', () => shiftCalendarMonth(-1));
    els.calNext.addEventListener('click', () => shiftCalendarMonth(1));
    els.calToday.addEventListener('click', goToTodayCalendar);

    els.calGrid.addEventListener('click', (event) => {
      const cell = event.target.closest('.day-cell');
      if (!cell) return;
      selectCalendarDay(cell.dataset.iso);
    });

    els.calGrid.addEventListener('keydown', (event) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      const current = event.target.closest('.day-cell');
      if (!current) return;

      const buttons = [...els.calGrid.querySelectorAll('.day-cell')];
      const index = buttons.indexOf(current);
      let next = index;
      if (event.key === 'ArrowLeft') next = index - 1;
      if (event.key === 'ArrowRight') next = index + 1;
      if (event.key === 'ArrowUp') next = index - 7;
      if (event.key === 'ArrowDown') next = index + 7;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next < 0 || next >= buttons.length) return;

      event.preventDefault();
      const target = buttons[next];
      target.focus();
      selectCalendarDay(target.dataset.iso);
    });
  }
}

/* ------------------------------ */
/* 9. Installable app (PWA)       */
/* ------------------------------ */

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches
    || window.matchMedia('(display-mode: fullscreen)').matches
    || window.navigator.standalone === true;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function updateInstallButton() {
  if (!els.installBtn) return;
  els.installBtn.hidden = isStandalone();
}

function closeInstallDialog() {
  if (!els.installDialog) return;
  if (typeof els.installDialog.close === 'function') {
    if (els.installDialog.open) els.installDialog.close();
  } else {
    els.installDialog.removeAttribute('open');
  }
}

function openInstallDialog() {
  if (!els.installDialog) return;

  // Chrome / Edge / Android: use the native install dialog if available
  if (deferredInstallPrompt) {
    const promptEvent = deferredInstallPrompt;
    promptEvent.prompt();
    promptEvent.userChoice.finally(() => {
      deferredInstallPrompt = null;
      updateInstallButton();
    });
    return;
  }

  const ios = isIosDevice();
  const steps = ios
    ? [
        "Open this page in <strong>Safari</strong>. If you're in another app, tap “Open in Safari”.",
        'Tap the <strong>Share</strong> button (the square with the upward arrow).',
        'Swipe and choose <strong>Add to Home Screen</strong>.',
        'Tap <strong>Add</strong>. Done: it opens full screen and works offline.',
      ]
    : [
        'Open this page in <strong>Chrome</strong>, <strong>Edge</strong> or <strong>Safari</strong> (on iPhone).',
        'Open the browser menu.',
        'Choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.',
        'Confirm. It opens as an app and works offline.',
      ];

  const note = location.protocol === 'file:'
    ? '<p class="install-dialog__note">You are opening the file locally. To install it on your iPhone, publish the folder on GitHub Pages (HTTPS) and open it from Safari.</p>'
    : "<p class=\"install-dialog__note\">On iPhone it has to be from Safari. It's saved as an app with its own icon and works without internet.</p>";

  els.installBody.innerHTML = `
    <p>Save your schedule on your phone as an app: its own icon, full screen and available offline.</p>
    <ol class="install-steps">${steps.map((step) => `<li><span>${step}</span></li>`).join('')}</ol>
    ${note}
  `;

  if (typeof els.installDialog.showModal === 'function') {
    els.installDialog.showModal();
  } else {
    els.installDialog.setAttribute('open', '');
  }
}

function initInstall() {
  if (!els.installBtn || !els.installDialog) return;
  updateInstallButton();

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    updateInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updateInstallButton();
    closeInstallDialog();
  });

  els.installBtn.addEventListener('click', openInstallDialog);
  if (els.installClose) els.installClose.addEventListener('click', closeInstallDialog);
  els.installDialog.addEventListener('click', (event) => {
    if (event.target === els.installDialog) closeInstallDialog();
  });
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const local = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (location.protocol !== 'https:' && !local) return;

  const register = () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* without a service worker the page still works online */
    });
  };

  if (document.readyState === 'complete') {
    register();
  } else {
    window.addEventListener('load', register, { once: true });
  }
}
/* ------------------------------ */
/* 7c. Language toggle (EN / ES)  */
/* ------------------------------ */

/* ------------------------------ */
/* 7c. Language toggle (EN / ES)  */
/* ------------------------------ */

const LANG_KEY = 'baruch-schedule-lang';
const I18N_UI = {
  en: {
    brandName: 'Schedule',
    brandSub: 'Baruch · Spring 2027',
    nav: ['Week', 'By day', 'Calendar', 'Floors', 'Courses'],
    todayJumpPrefix: 'Today',
    weekTitle: 'Weekly view',
    weekSub: 'Monday to Saturday, 8:30 AM to 2:30 PM. Tap a class to open its day.',
    dayTitle: 'By day',
    daySub: 'Pick a day to see its classes with time, floor and room.',
    calTitle: 'Semester calendar',
    calSub: 'Every day of Spring 2027: class days, free days, closed days, spring recess and finals. Change months and tap a day to see the details.',
    calToday: 'Today',
    calWeekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    calMilestones: 'Semester milestones',
    calExportTitle: 'Take it to your calendar',
    calExportText: 'Your classes, no-class days and a heads-up the night before, ready for your iPhone Calendar or Google Calendar.',
    calExportBtn: 'Export .ics',
    floorsTitle: 'Floors and rooms',
    floorsSub: 'Your classes grouped by floor and, within each floor, by room. In-person classes are at Newman Vertical Campus.',
    coursesTitle: 'Your courses',
    installBtn: 'Install app',
    backTop: 'Back to today',
    noticeTitle: 'Class status',
    nextDayTag: 'Tomorrow',
    btnText: 'ES',
    btnLabel: 'Switch language to Spanish',
  },
  es: {
    brandName: 'Horario',
    brandSub: 'Baruch · Primavera 2027',
    nav: ['Semana', 'Por día', 'Calendario', 'Pisos', 'Cursos'],
    todayJumpPrefix: 'Hoy',
    weekTitle: 'Vista semanal',
    weekSub: 'Lunes a sábado, 8:30 AM a 2:30 PM. Toca una clase para ver su día.',
    dayTitle: 'Por día',
    daySub: 'Elige un día para ver sus clases con hora, piso y salón.',
    calTitle: 'Calendario del semestre',
    calSub: 'Todos los días de Primavera 2027: días de clase, libres, cerrado, receso y finales. Cambia de mes y toca un día para ver los detalles.',
    calToday: 'Hoy',
    calWeekdays: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    calMilestones: 'Fechas clave del semestre',
    calExportTitle: 'Llévalo a tu calendario',
    calExportText: 'Tus clases, días sin clase y recordatorios la noche anterior, listos para iPhone o Google Calendar.',
    calExportBtn: 'Exportar .ics',
    floorsTitle: 'Pisos y salones',
    floorsSub: 'Tus clases agrupadas por piso y salón. Las presenciales son en Newman Vertical Campus.',
    coursesTitle: 'Tus cursos',
    installBtn: 'Instalar app',
    backTop: 'Volver a hoy',
    noticeTitle: 'Estado de clases',
    nextDayTag: 'Mañana',
    btnText: 'EN',
    btnLabel: 'Cambiar idioma a inglés',
  },
};

const DYNAMIC_MAP_ES = [
  [/\bMonday\b/g, 'Lunes'],
  [/\bTuesday\b/g, 'Martes'],
  [/\bWednesday\b/g, 'Miércoles'],
  [/\bThursday\b/g, 'Jueves'],
  [/\bFriday\b/g, 'Viernes'],
  [/\bSaturday\b/g, 'Sábado'],
  [/\bSunday\b/g, 'Domingo'],
  [/\bMon\b/g, 'Lun'],
  [/\bTue\b/g, 'Mar'],
  [/\bWed\b/g, 'Mié'],
  [/\bThu\b/g, 'Jue'],
  [/\bFri\b/g, 'Vie'],
  [/\bSat\b/g, 'Sáb'],
  [/\bSun\b/g, 'Dom'],
  [/\bJanuary\b/g, 'Enero'],
  [/\bFebruary\b/g, 'Febrero'],
  [/\bMarch\b/g, 'Marzo'],
  [/\bApril\b/g, 'Abril'],
  [/\bMay\b/g, 'Mayo'],
  [/\bJune\b/g, 'Junio'],
  [/\bDecember\b/g, 'Diciembre'],
  [/\bJan\b/g, 'Ene'],
  [/\bApr\b/g, 'Abr'],
  [/\bDec\b/g, 'Dic'],
  [/\bNo classes today\b/gi, 'Hoy no hay clases'],
  [/\bUpcoming start\b/gi, 'Inicio próximo'],
  [/\bKey dates\b/gi, 'Fechas clave'],
  [/\bHide dates\b/gi, 'Ocultar fechas'],
  [/\bSpring 2027\b/g, 'Primavera 2027'],
  [/\bCourses\b/gi, 'Cursos'],
  [/\bClasses per week\b/gi, 'Clases por semana'],
  [/\bDays with classes\b/gi, 'Días con clases'],
  [/\bClass hours\b/gi, 'Horas de clase'],
  [/\bdays and\b/gi, 'días y'],
  [/\buntil\b/gi, 'para'],
  [/\bClasses start\b/gi, 'Inicio de clases'],
  [/\bNext key date\b/gi, 'Próxima fecha clave'],
  [/\bSpring semester classes begin on\b/gi, 'Las clases del semestre empiezan el'],
  [/\bThe semester starts on\b/gi, 'El semestre empieza el'],
  [/\bTomorrow, ([^,]+), ([^,]+), you have no classes\./gi, 'Mañana, $1, $2, no tienes clases.'],
  [/\bYour next class is on\b/gi, 'Tu próxima clase es el'],
];

function applyDynamicTranslation(lang) {
  const selectors = [
    '#todayWeekday',
    '#todayDate',
    '#todaySummary',
    '#noticeBadge',
    '#noticeToggleLabel',
    '#noticePrimary',
    '#nextDayTitle',
    '#nextDayDetail',
    '.notice__chip-label',
    '.notice__chip-text',
    '.today__empty-title',
    '.today__empty-text',
    '.stat__label',
    '.week-head__label',
    '.today__kicker',
    '#liveCountdown',
  ];

  selectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (!el.dataset.origText) {
        el.dataset.origText = el.innerHTML;
      }
      if (lang === 'en') {
        el.innerHTML = el.dataset.origText;
        return;
      }
      let html = el.dataset.origText;
      DYNAMIC_MAP_ES.forEach(([regex, replacement]) => {
        html = html.replace(regex, replacement);
      });
      el.innerHTML = html;
    });
  });
}

function applyLanguage(lang, persist = false) {
  const next = lang === 'es' ? 'es' : 'en';
  const t = I18N_UI[next];
  document.documentElement.lang = next;
  document.documentElement.dataset.lang = next;

  const setText = (sel, value) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = value;
  };

  setText('.brand__name', t.brandName);
  setText('.brand__sub', t.brandSub);

  document.querySelectorAll('.topnav a').forEach((link, i) => {
    if (t.nav[i]) link.textContent = t.nav[i];
  });

  if (els.todayJumpLabel) {
    els.todayJumpLabel.textContent = `${t.todayJumpPrefix} · ${MONTHS_SHORT[now.getMonth()]} ${now.getDate()}`;
  }

  const setSectionTitle = (id, text) => {
    const h2 = document.getElementById(id);
    if (!h2) return;
    const num = h2.querySelector('.panel__num');
    h2.innerHTML = num ? `${num.outerHTML}${text}` : text;
  };

  setSectionTitle('weekTitle', t.weekTitle);
  setText('#week .panel__subtitle', t.weekSub);
  setSectionTitle('dayTitle', t.dayTitle);
  setText('#day .panel__subtitle', t.daySub);
  setSectionTitle('calendarTitle', t.calTitle);
  setText('#calendar .panel__subtitle', t.calSub);
  setText('#calToday', t.calToday);

  document.querySelectorAll('.cal-weekdays span').forEach((span, i) => {
    if (t.calWeekdays[i]) span.textContent = t.calWeekdays[i];
  });

  setText('#calMilestonesTitle', t.calMilestones);
  setText('#calExportTitle', t.calExportTitle);
  setText('.cal-export__text', t.calExportText);

  const exportBtn = document.getElementById('calExport');
  if (exportBtn) {
    const svg = exportBtn.querySelector('svg');
    exportBtn.innerHTML = svg ? `${svg.outerHTML}${t.calExportBtn}` : t.calExportBtn;
  }

  setSectionTitle('floorsTitle', t.floorsTitle);
  setText('#floors .panel__subtitle', t.floorsSub);
  setSectionTitle('coursesTitle', t.coursesTitle);

  const installBtn = document.getElementById('installBtn');
  if (installBtn) {
    const svg = installBtn.querySelector('svg');
    installBtn.innerHTML = svg ? `${svg.outerHTML}${t.installBtn}` : t.installBtn;
  }

  const backTop = document.querySelector('.footer__top');
  if (backTop) backTop.innerHTML = `${t.backTop} <span aria-hidden="true">↑</span>`;

  const noticeTitle = document.getElementById('noticeTitle');
  if (noticeTitle) {
    const dot = noticeTitle.querySelector('.notice__dot');
    noticeTitle.innerHTML = dot ? `${dot.outerHTML}${t.noticeTitle}` : t.noticeTitle;
  }

  const nextTag = document.querySelector('.nextday__tag');
  if (nextTag) {
    const svg = nextTag.querySelector('svg');
    nextTag.innerHTML = svg ? `${svg.outerHTML}${t.nextDayTag}` : t.nextDayTag;
  }

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.textContent = t.btnText;
    langBtn.setAttribute('aria-label', t.btnLabel);
    langBtn.setAttribute('title', t.btnLabel);
  }

  applyDynamicTranslation(next);

  if (persist) {
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch (e) { /* storage not available */ }
  }
}

function initLanguage() {
  let saved = 'en';
  try {
    saved = localStorage.getItem(LANG_KEY) || 'en';
  } catch (e) { /* storage not available */ }

  applyLanguage(saved);

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const current = document.documentElement.dataset.lang === 'es' ? 'es' : 'en';
      applyLanguage(current === 'en' ? 'es' : 'en', true);
      window.location.reload();
    });
  }
}

function init() {
  renderToday();
  renderNotice();
  renderStats();
  renderTabs();
  renderWeek();
  scrollWeekToDay((today || DAYS[0]).id);
  renderFloors();
  renderCourses();
  renderAgenda();
  initCalendarState();
  renderCalendar();
  initTheme();
  initLanguage();
  bindEvents();
  initTopnavSpy();
  initInstall();

  lastDayStamp = isoDate(now);
  lastStateKey = currentStateKey();
  updateLive();
  startClock();
  registerServiceWorker();
}

init();
