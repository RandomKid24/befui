import 'package:flutter/material.dart';

import 'core.dart';
import 'icons.dart';
import 'theme.dart';

enum BefSeatStatus { free, taken, held }

@immutable
class BefSeat {
  const BefSeat({
    required this.id,
    required this.zone,
    this.status = BefSeatStatus.free,
    this.accessible = false,
  });
  final String id, zone;
  final BefSeatStatus status;

  /// A space for a wheelchair.
  final bool accessible;
}

/// One row of a plan. A null seat is an aisle.
@immutable
class BefSeatRow {
  const BefSeatRow({required this.label, required this.seats});

  /// Writes a row as text: `o` free, `x` taken, `h` held, `w` free wheelchair space, `.` aisle.
  factory BefSeatRow.pattern(String label, String pattern, String zone) {
    var n = 0;
    return BefSeatRow(
      label: label,
      seats: [
        for (final ch in pattern.split(''))
          ch == '.'
              ? null
              : BefSeat(
                  id: '$label${++n}',
                  zone: zone,
                  accessible: ch == 'w',
                  status: ch == 'x'
                      ? BefSeatStatus.taken
                      : ch == 'h'
                      ? BefSeatStatus.held
                      : BefSeatStatus.free,
                ),
      ],
    );
  }
  final String label;
  final List<BefSeat?> seats;
}

@immutable
class BefSeatZone {
  const BefSeatZone({required this.id, required this.name, required this.price});
  final String id, name;
  final num price;
}

/// The best block of [count] free seats side by side: nearest the middle, then nearer the front. Never across an aisle.
List<String> befFindSeats(List<BefSeatRow> rows, int count, {String? zone}) {
  var best = <String>[];
  var low = double.infinity;
  for (var r = 0; r < rows.length; r++) {
    final seats = rows[r].seats;
    for (var i = 0; i + count <= seats.length; i++) {
      final block = seats.sublist(i, i + count);
      if (!block.every(
        (s) =>
            s != null && s.status == BefSeatStatus.free && !s.accessible && (zone == null || s.zone == zone),
      )) {
        continue;
      }
      final cost = (i + (count - 1) / 2 - (seats.length - 1) / 2).abs() + r * 0.6;
      if (cost < low) {
        low = cost;
        best = [for (final s in block) s!.id];
      }
    }
  }
  return best;
}

/// Pick seats on a plan: a theatre, a coach, a flight. A seat out of reach says why, and [max] stops the choice with a message.
class BefSeatMap extends StatefulWidget {
  const BefSeatMap({
    super.key,
    required this.rows,
    required this.zones,
    required this.value,
    required this.onChanged,
    this.max = 8,
    this.stage = 'Stage',
    this.curve = 0,
    this.size = 32,
    this.format,
  });
  final List<BefSeatRow> rows;
  final List<BefSeatZone> zones;
  final List<String> value;
  final ValueChanged<List<String>> onChanged;
  final int max;

  /// Name of what the seats face. Empty to leave it out.
  final String stage;

  /// How far the ends of a row bend towards the stage.
  final double curve;
  final double size;
  final String Function(num price)? format;

  @override
  State<BefSeatMap> createState() => _BefSeatMapState();
}

class _BefSeatMapState extends State<BefSeatMap> {
  final _scroll = ScrollController();
  String _said = '';

  @override
  void initState() {
    super.initState();
    // where the plan is wider than the phone, start at the middle, where people look first
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scroll.hasClients) _scroll.jumpTo(_scroll.position.maxScrollExtent / 2);
    });
  }

  @override
  void dispose() {
    _scroll.dispose();
    super.dispose();
  }

  String _price(num p) => widget.format?.call(p) ?? '$p';

  /// Up to four zones, told apart by the bar on the seat, the legend and the seat's own label.
  Color _zone(int i) => (Theme.of(context).brightness == Brightness.dark
      ? const [Color(0xFF3B82F6), Color(0xFFD97706), Color(0xFF0D9D7A), Color(0xFFD946EF)]
      : const [Color(0xFF2563EB), Color(0xFFB45309), Color(0xFF0D9373), Color(0xFFA21CAF)])[i % 4];

  void _tap(BefSeat s) {
    final on = widget.value.contains(s.id);
    final said = on
        ? ''
        : s.status == BefSeatStatus.taken
        ? 'Seat ${s.id} is taken.'
        : s.status == BefSeatStatus.held
        ? 'Seat ${s.id} is on hold.'
        : widget.value.length >= widget.max
        ? 'You can choose up to ${widget.max} seats. Remove one first.'
        : '';
    setState(() => _said = said);
    if (said.isEmpty) {
      widget.onChanged(on ? [...widget.value.where((x) => x != s.id)] : [...widget.value, s.id]);
    }
  }

  Widget _seat(BefSeatRow row, int i, int cols) {
    final c = context.bef;
    final s = row.seats[i];
    if (s == null) return SizedBox(width: widget.size + 4);
    final z = widget.zones.indexWhere((x) => x.id == s.zone);
    final on = widget.value.contains(s.id);
    final taken = s.status == BefSeatStatus.taken, held = s.status == BefSeatStatus.held;
    final far = (i - (row.seats.length - 1) / 2) / (cols / 2);
    final number = s.id.substring(row.label.length);
    final state = taken
        ? ', taken'
        : held
        ? ', on hold'
        : '';
    return Transform.translate(
      offset: Offset(0, widget.curve * (1 - far * far)),
      child: Padding(
        padding: const EdgeInsets.all(2),
        child: Semantics(
          button: true,
          selected: on,
          enabled: !taken && !held,
          label:
              'Row ${row.label}, seat $number, ${widget.zones[z].name}, ${_price(widget.zones[z].price)}${s.accessible ? ', wheelchair space' : ''}$state',
          excludeSemantics: true,
          onTap: () => _tap(s),
          child: BefPressable(
            semanticsRole: false,
            onPressed: () => _tap(s),
            builder: (context, states) => Container(
              width: widget.size,
              height: widget.size,
              clipBehavior: Clip.antiAlias,
              decoration: BoxDecoration(
                color: on
                    ? c.primary
                    : taken
                    ? c.foreground.withValues(alpha: 0.1)
                    : held
                    ? c.secondary
                    : c.background,
                borderRadius: const BorderRadius.vertical(
                  top: Radius.circular(6),
                  bottom: Radius.circular(3),
                ),
                border: on || taken
                    ? null
                    : Border.all(color: held ? c.foreground.withValues(alpha: 0.4) : c.border),
                boxShadow: states.contains(WidgetState.focused) ? befFocusRing(context) : null,
              ),
              child: taken
                  ? null
                  : Stack(
                      alignment: Alignment.center,
                      children: [
                        if (s.accessible)
                          CustomPaint(
                            size: const Size.square(16),
                            painter: _Chair(on ? c.primaryForeground : c.foreground),
                          )
                        else if (held && !on)
                          BefIcon(BefIcons.lock, size: 12, color: c.mutedForeground)
                        else
                          Text(
                            number,
                            style: BefText.style(
                              context,
                              size: 11,
                              weight: FontWeight.w500,
                              color: on ? c.primaryForeground : c.foreground,
                            ),
                          ),
                        if (!on && widget.zones.length > 1)
                          Positioned(
                            left: 0,
                            right: 0,
                            bottom: 0,
                            child: ColoredBox(color: _zone(z), child: const SizedBox(height: 3)),
                          ),
                      ],
                    ),
            ),
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    final cols = widget.rows.fold(0, (n, r) => r.seats.length > n ? r.seats.length : n);
    final quiet = BefText.style(context, size: 12, color: c.mutedForeground);
    Widget key(Widget mark, String name, [String? price]) => Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        mark,
        const SizedBox(width: 8),
        Text(name, style: price == null ? quiet : BefText.style(context, size: 12)),
        if (price != null) Text(' $price', style: quiet),
      ],
    );
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Directionality(
          textDirection: TextDirection.ltr,
          child: SingleChildScrollView(
            controller: _scroll,
            scrollDirection: Axis.horizontal,
            child: Column(
              children: [
                if (widget.stage.isNotEmpty)
                  Container(
                    width: cols * (widget.size + 4) * 0.6,
                    margin: const EdgeInsets.only(bottom: 16),
                    padding: const EdgeInsets.fromLTRB(0, 4, 0, 8),
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: c.secondary,
                      borderRadius: BorderRadius.vertical(
                        bottom: Radius.elliptical(cols * (widget.size + 4) * 0.3, 24),
                      ),
                    ),
                    child: Text(widget.stage, style: quiet),
                  ),
                for (final row in widget.rows)
                  Row(
                    children: [
                      SizedBox(
                        width: 24,
                        child: Text(row.label, textAlign: TextAlign.center, style: quiet),
                      ),
                      for (var i = 0; i < row.seats.length; i++) _seat(row, i, cols),
                      const SizedBox(width: 24),
                    ],
                  ),
                SizedBox(height: widget.curve + 4),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Wrap(
          alignment: WrapAlignment.center,
          spacing: 20,
          runSpacing: 8,
          children: [
            if (widget.zones.length > 1)
              for (var i = 0; i < widget.zones.length; i++)
                key(
                  Container(width: 16, height: 3, color: _zone(i)),
                  widget.zones[i].name,
                  _price(widget.zones[i].price),
                ),
            key(
              Container(
                width: 14,
                height: 14,
                decoration: BoxDecoration(
                  color: c.foreground.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(3),
                ),
              ),
              'Taken',
            ),
            if (widget.rows.any((r) => r.seats.any((s) => s?.status == BefSeatStatus.held)))
              key(BefIcon(BefIcons.lock, size: 14, color: c.mutedForeground), 'On hold'),
          ],
        ),
        if (_said.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(top: 12),
            child: Semantics(
              liveRegion: true,
              child: Text(_said, style: BefText.style(context, size: 13, color: c.mutedForeground)),
            ),
          ),
      ],
    );
  }
}

/// A wheelchair, the same drawing as the web component.
class _Chair extends CustomPainter {
  _Chair(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 24);
    final p = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    canvas.drawCircle(const Offset(10, 4.5), 1.5, p);
    canvas.drawPath(
      Path()
        ..moveTo(10, 8)
        ..lineTo(10, 14)
        ..lineTo(16, 14)
        ..lineTo(18, 19)
        ..moveTo(10, 10.5)
        ..lineTo(14.5, 10.5),
      p,
    );
    canvas.drawArc(Rect.fromCircle(center: const Offset(10, 16), radius: 5), 0.6, 3.7, false, p);
  }

  @override
  bool shouldRepaint(_Chair old) => old.color != color;
}
