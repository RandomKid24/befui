import 'package:flutter/material.dart';

import '../befui/shift_roster.dart';

Widget example(BuildContext context) => StatefulBuilder(
  builder: (context, set) => BefShiftRoster(
    days: _days,
    shifts: const [
      BefShift(id: 'day', name: 'Day', start: 7, end: 15, need: 2),
      BefShift(id: 'late', name: 'Late', start: 14, end: 22, need: 1),
      BefShift(id: 'night', name: 'Night', start: 22, end: 31, need: 1),
    ],
    people: const [
      BefRosterPerson(id: 'asha', name: 'Asha Verma', maxHours: 40),
      BefRosterPerson(id: 'joel', name: 'Joel Mathew', maxHours: 40, off: {'Sat 10', 'Sun 11'}),
      BefRosterPerson(id: 'zoya', name: 'Zoya Khan', maxHours: 24),
      BefRosterPerson(id: 'ravi', name: 'Ravi Menon', maxHours: 45),
    ],
    value: _roster,
    onChanged: (v) => set(() => _roster = v),
  ),
);

const _days = ['Mon 5', 'Tue 6', 'Wed 7', 'Thu 8', 'Fri 9', 'Sat 10', 'Sun 11'];
const _plan = {
  'asha': ['day', 'day', 'day', 'day', 'day'],
  'joel': ['late', 'day', 'day', 'late', ''],
  'zoya': ['', 'day', '', 'day', 'late'],
  'ravi': ['night', 'night', 'night', 'night', 'night'],
};
Map<String, String> _roster = {
  for (final e in _plan.entries)
    for (final (i, s) in e.value.indexed)
      if (s.isNotEmpty) '${e.key}:${_days[i]}': s,
};
