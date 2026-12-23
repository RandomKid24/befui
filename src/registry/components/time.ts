import { m } from '../meta';

export default [
  m('event-calendar', 'Event calendar', 'Time', 'Month view with events on their days, multi-day spans, +n more overflow, locale-aware names and RTL arrows.', { requires: ['button', 'calendar', 'icons'], wide: true, keywords: ['schedule', 'agenda', 'month', 'planner', 'holidays'] }),
  m('week-strip', 'Week strip', 'Time', 'Seven day pills with previous and next week arrows, a selected day and dots under days that have something. Arrow keys move the day.', { requires: ['icons'], keywords: ['date', 'week', 'schedule', 'attendance', 'booking', 'calendar', 'mobile', 'day picker'] }),
  m('day-agenda', 'Day agenda', 'Time', 'One day as a time grid: events sit at their time, overlapping ones share the width, a red now-line marks the time.', { keywords: ['schedule', 'calendar', 'day view', 'timetable', 'meetings', 'appointments', 'planner', 'agenda'] }),
  m('date-preset-select', 'Date preset select', 'Time', 'A compact Last 7 days dropdown for dashboards: pick a preset and get a from and to range.', { deps: ['@radix-ui/react-dropdown-menu'], requires: ['button', 'date-picker', 'calendar', 'dropdown-menu', 'icons'], keywords: ['date', 'range', 'preset', 'filter', 'dashboard', 'last 7 days'] }),
  m('cron-builder', 'Cron builder', 'Time', 'Pick a schedule in words (every N minutes, daily, weekly, monthly) and get the cron expression, a plain sentence and the next three runs. Custom mode checks your own.', { requires: ['copy-button'], keywords: ['cron', 'schedule', 'recurring', 'jobs', 'scheduler', 'expression', 'timer'] }),
  m('timezone-picker', 'Timezone picker', 'Time', 'Search every time zone by city or region and see its offset and the time there now. Starts on your own zone.', { deps: ['@radix-ui/react-popover'], requires: ['icons', 'popover'], keywords: ['timezone', 'time zone', 'utc', 'offset', 'clock', 'locale', 'settings', 'meeting'] }),
  m('time-picker', 'Time picker', 'Time', 'Hour, minute and AM/PM segments you type into or step with arrow keys. 12 or 24 hour.', { requires: ['icons'], keywords: ['clock', 'hour', 'minute', 'shift', 'schedule', 'form'] }),
  m('analog-clock', 'Analog clock', 'Time', 'SVG clock for any time zone, with a second hand that ticks with a small bounce.', { keywords: ['watch', 'timezone', 'hands', 'time'] }),
  m('world-clock', 'World clock', 'Time', 'Cities with live local time, a day or night icon and the hour difference from you.', { requires: ['icons'], keywords: ['timezone', 'team', 'remote', 'cities'] }),
  m('stopwatch', 'Stopwatch', 'Time', 'Start, pause, lap and reset, down to hundredths of a second.', { requires: ['icons', 'button'], keywords: ['lap', 'timer', 'time tracking'] }),
  m('timer', 'Timer', 'Time', 'Countdown with a ring that drains smoothly, presets and an onDone callback.', { requires: ['icons', 'button'], keywords: ['countdown', 'pomodoro', 'focus'] }),
  m('relative-time', 'Relative time', 'Time', '"3 minutes ago", kept live. Hover for the full date. Uses Intl, so it speaks your locale.', { keywords: ['ago', 'timestamp', 'activity', 'feed', 'date'] }),
];
