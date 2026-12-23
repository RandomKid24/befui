import 'package:flutter/material.dart';

import 'core.dart';
import 'icons.dart';
import 'theme.dart';

@immutable
class BefRosterPerson {
  const BefRosterPerson({
    required this.id,
    required this.name,
    this.role,
    this.maxHours,
    this.off = const {},
  });
  final String id, name;
  final String? role;

  /// Contract hours a week. Over this is flagged.
  final double? maxHours;

  /// Days (as given in `days`) they cannot work.
  final Set<String> off;
}

@immutable
class BefShift {
  const BefShift({
    required this.id,
    required this.name,
    required this.start,
    required this.end,
    required this.need,
  });
  final String id, name;

  /// Hours from midnight. A night shift ends past 24, such as 22 to 30.
  final double start, end;

  /// How many people each day needs.
  final int need;
}

String _hours(double h) => h == h.roundToDouble() ? '${h.toInt()}' : '$h';

/// Everything wrong with one person's week, by day: too little rest between shifts, or a shift on a day off.
/// [roster] maps `personId:day` to a shift id.
Map<String, String> befRosterProblems(
  BefRosterPerson person,
  List<String> days,
  List<BefShift> shifts,
  Map<String, String> roster, {
  double minRest = 11,
}) {
  BefShift? on(int i) =>
      i < 0 ? null : shifts.where((s) => s.id == roster['${person.id}:${days[i]}']).firstOrNull;
  final out = <String, String>{};
  for (var i = 0; i < days.length; i++) {
    final s = on(i);
    if (s == null) continue;
    if (person.off.contains(days[i])) {
      out[days[i]] = 'On leave this day';
      continue;
    }
    final prev = on(i - 1);
    if (prev != null && 24 - prev.end + s.start < minRest) {
      out[days[i]] = 'Only ${_hours(24 - prev.end + s.start)} hours of rest after ${prev.name.toLowerCase()}';
    }
  }
  return out;
}

/// A week of shifts, people down and days across. Pick a shift, then tap the days it goes on.
/// It checks rest time, leave and contract hours as you go, and the rows below say where a day is still short.
class BefShiftRoster extends StatefulWidget {
  const BefShiftRoster({
    super.key,
    required this.people,
    required this.days,
    required this.shifts,
    required this.value,
    required this.onChanged,
    this.minRest = 11,
  });
  final List<BefRosterPerson> people;
  final List<String> days;
  final List<BefShift> shifts;

  /// `personId:day` to a shift id.
  final Map<String, String> value;
  final ValueChanged<Map<String, String>> onChanged;

  /// Hours someone must have between two shifts.
  final double minRest;

  @override
  State<BefShiftRoster> createState() => _BefShiftRosterState();
}

class _BefShiftRosterState extends State<BefShiftRoster> {
  late String _brush = widget.shifts.first.id; // '' clears

  static const _row = 48.0, _short = 32.0;

  (Color, Color) _tone(int i) {
    final c = context.bef;
    return [
      (c.warning.withValues(alpha: 0.2), c.foreground),
      (c.primary.withValues(alpha: 0.2), c.foreground),
      (c.foreground, c.background),
    ][i % 3];
  }

  void _tap(String key) {
    final next = {...widget.value};
    if (_brush.isEmpty || next[key] == _brush) {
      next.remove(key);
    } else {
      next[key] = _brush;
    }
    widget.onChanged(next);
  }

  String _clock(double h) =>
      '${(h.floor() % 24).toString().padLeft(2, '0')}:${((h % 1) * 60).round().toString().padLeft(2, '0')}';

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    final quiet = BefText.style(context, size: 12, color: c.mutedForeground);
    final line = BorderSide(color: c.border);
    final problems = {
      for (final p in widget.people)
        p.id: befRosterProblems(p, widget.days, widget.shifts, widget.value, minRest: widget.minRest),
    };
    double hours(BefRosterPerson p) => widget.days.fold(0, (n, d) {
      final s = widget.shifts.where((x) => x.id == widget.value['${p.id}:$d']).firstOrNull;
      return n + (s == null ? 0 : s.end - s.start);
    });
    Widget box(Widget child, {double height = _row, double? width, Color? color, bool left = true}) =>
        Container(
          height: height,
          width: width,
          padding: const EdgeInsets.symmetric(horizontal: 8),
          alignment: AlignmentDirectional.centerStart,
          decoration: BoxDecoration(
            color: color,
            border: BorderDirectional(bottom: line, start: left ? line : BorderSide.none),
          ),
          child: child,
        );

    Widget brush(String id, String name, String? time, int i) {
      final on = _brush == id;
      final (fill, ink) = _tone(i);
      return Semantics(
        selected: on,
        child: BefPressable(
          onPressed: () => setState(() => _brush = id),
          builder: (context, states) => Container(
            height: 40,
            padding: const EdgeInsets.symmetric(horizontal: 12),
            decoration: BoxDecoration(
              color: on ? c.accent : c.background,
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: on ? c.primary : c.border),
              boxShadow: states.contains(WidgetState.focused) ? befFocusRing(context) : null,
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  width: 20,
                  height: 20,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: id.isEmpty ? null : fill,
                    border: id.isEmpty ? Border.all(color: c.border) : null,
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: id.isEmpty
                      ? null
                      : Text(
                          name[0],
                          style: BefText.style(context, size: 11, weight: FontWeight.w600, color: ink),
                        ),
                ),
                const SizedBox(width: 8),
                Text(name, style: BefText.style(context, size: 13, weight: FontWeight.w500)),
                if (time != null) Text('  $time', style: quiet),
              ],
            ),
          ),
        ),
      );
    }

    Widget day(BefRosterPerson p, String d) {
      final key = '${p.id}:$d';
      final i = widget.shifts.indexWhere((s) => s.id == widget.value[key]);
      final wrong = problems[p.id]![d];
      final (fill, ink) = _tone(i < 0 ? 0 : i);
      final word = i >= 0 ? widget.shifts[i].name : (p.off.contains(d) ? 'Leave' : '');
      return Semantics(
        button: true,
        label: '${p.name}, $d: ${word.isEmpty ? 'free' : word}${wrong == null ? '' : '. $wrong'}',
        excludeSemantics: true,
        onTap: () => _tap(key),
        child: BefPressable(
          semanticsRole: false,
          pressScale: 1,
          onPressed: () => _tap(key),
          builder: (context, states) => Container(
            width: 76,
            height: _row,
            padding: const EdgeInsets.all(4),
            decoration: BoxDecoration(
              color: states.contains(WidgetState.hovered) ? c.secondary : null,
              border: BorderDirectional(bottom: line, start: line),
            ),
            child: Container(
              alignment: Alignment.center,
              decoration: i < 0
                  ? null
                  : BoxDecoration(
                      color: fill,
                      borderRadius: BorderRadius.circular(4),
                      border: wrong == null ? null : Border.all(color: c.destructive, width: 2),
                    ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (wrong != null) ...[
                    BefIcon(BefIcons.triangleAlert, size: 13, color: ink),
                    const SizedBox(width: 3),
                  ],
                  Text(
                    word,
                    style: BefText.style(
                      context,
                      size: 12,
                      weight: i < 0 ? FontWeight.w400 : FontWeight.w500,
                      color: i < 0 ? c.mutedForeground : ink,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      );
    }

    Widget need(BefShift s, String d) {
      final n = widget.people.where((p) => widget.value['${p.id}:$d'] == s.id).length;
      final short = s.need - n;
      return box(
        Center(
          child: Text(
            short > 0 ? '$short short' : '$n',
            style: BefText.style(
              context,
              size: 12,
              weight: short > 0 ? FontWeight.w500 : FontWeight.w400,
              color: short > 0 ? c.destructive : c.mutedForeground,
            ),
          ),
        ),
        height: _short,
        width: 76,
      );
    }

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            for (final (i, s) in widget.shifts.indexed)
              brush(s.id, s.name, '${_clock(s.start)} to ${_clock(s.end)}', i),
            brush('', 'Clear', null, 0),
          ],
        ),
        const SizedBox(height: 12),
        Container(
          clipBehavior: Clip.antiAlias,
          foregroundDecoration: BoxDecoration(
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: c.border),
          ),
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(8)),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // names stay in place while the days scroll
              SizedBox(
                width: 116,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    box(
                      Text('Person', style: quiet),
                      height: _short,
                      color: c.muted,
                      left: false,
                    ),
                    for (final p in widget.people)
                      box(
                        Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              p.name,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: BefText.style(context, size: 13, weight: FontWeight.w500),
                            ),
                            Text(
                              p.maxHours == null
                                  ? '${_hours(hours(p))} h'
                                  : hours(p) > p.maxHours!
                                  ? '${_hours(hours(p))} h, ${_hours(hours(p) - p.maxHours!)} over'
                                  : '${_hours(hours(p))} of ${_hours(p.maxHours!)} h',
                              maxLines: 1,
                              style: BefText.style(
                                context,
                                size: 12,
                                color: p.maxHours != null && hours(p) > p.maxHours!
                                    ? c.destructive
                                    : c.mutedForeground,
                              ),
                            ),
                          ],
                        ),
                        left: false,
                      ),
                    for (final s in widget.shifts)
                      box(
                        Text('${s.name}, needs ${s.need}', maxLines: 1, style: quiet),
                        height: _short,
                        left: false,
                      ),
                  ],
                ),
              ),
              Expanded(
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          for (final d in widget.days)
                            box(
                              Center(child: Text(d, style: quiet)),
                              height: _short,
                              width: 76,
                              color: c.muted,
                            ),
                        ],
                      ),
                      for (final p in widget.people) Row(children: [for (final d in widget.days) day(p, d)]),
                      for (final s in widget.shifts) Row(children: [for (final d in widget.days) need(s, d)]),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
        for (final p in widget.people)
          for (final e in problems[p.id]!.entries)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Padding(
                    padding: const EdgeInsets.only(top: 3),
                    child: BefIcon(BefIcons.triangleAlert, size: 14, color: c.destructive),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text.rich(
                      TextSpan(
                        text: '${p.name}, ${e.key}. ',
                        style: BefText.style(context, size: 13, weight: FontWeight.w500),
                        children: [
                          TextSpan(
                            text: '${e.value}.',
                            style: BefText.style(context, size: 13, color: c.mutedForeground),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
      ],
    );
  }
}
