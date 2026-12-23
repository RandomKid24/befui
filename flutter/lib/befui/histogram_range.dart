import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'input.dart';
import 'theme.dart';

/// A range filter that shows what it will hide: bars of how many items sit at each value, two handles under them and two boxes for exact numbers.
class BefHistogramRange extends StatefulWidget {
  const BefHistogramRange({
    super.key,
    required this.data,
    required this.value,
    required this.onChanged,
    required this.label,
    this.noun = 'items',
    this.min,
    this.max,
    this.step = 1,
    this.bins = 24,
    this.format,
  });

  /// One number per item, such as the price of every result.
  final List<num> data;
  final RangeValues value;
  final ValueChanged<RangeValues> onChanged;

  /// What is being filtered, such as "Price per night".
  final String label;

  /// What is being counted, such as "stays".
  final String noun;

  /// Ends of the scale. Default to the smallest and largest number in [data].
  final double? min, max;
  final double step;
  final int bins;
  final String Function(double)? format;

  @override
  State<BefHistogramRange> createState() => _BefHistogramRangeState();
}

class _BefHistogramRangeState extends State<BefHistogramRange> {
  bool? _low; // which handle is being dragged

  double get _min => widget.min ?? widget.data.reduce(math.min).toDouble();
  double get _max => math.max(widget.max ?? widget.data.reduce(math.max).toDouble(), _min + widget.step);
  String _fmt(double v) =>
      widget.format?.call(v) ?? (v == v.roundToDouble() ? v.toInt().toString() : v.toString());

  void _set(bool low, double v) {
    v = (_min + ((v - _min) / widget.step).round() * widget.step).clamp(_min, _max);
    final r = widget.value;
    widget.onChanged(
      low ? RangeValues(math.min(v, r.end), r.end) : RangeValues(r.start, math.max(v, r.start)),
    );
  }

  Widget _handle(bool low, double w) {
    final c = context.bef;
    final v = low ? widget.value.start : widget.value.end;
    return Positioned(
      left: 10 + (v - _min) / (_max - _min) * (w - 20) - 22,
      bottom: 0,
      child: Semantics(
        slider: true,
        label: '${widget.label}, ${low ? 'from' : 'to'}',
        value: _fmt(v),
        increasedValue: _fmt(v + widget.step),
        decreasedValue: _fmt(v - widget.step),
        onIncrease: () => _set(low, v + widget.step),
        onDecrease: () => _set(low, v - widget.step),
        // a 44px target around a 20px handle
        child: SizedBox(
          width: 44,
          height: 44,
          child: Center(
            child: Container(
              width: 20,
              height: 20,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: c.background,
                border: Border.all(color: c.primary, width: 2),
                boxShadow: BefShadow.sm,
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
    final bars = List.filled(widget.bins, 0);
    for (final d in widget.data) {
      if (d >= _min && d <= _max) {
        bars[math.min(widget.bins - 1, ((d - _min) / (_max - _min) * widget.bins).floor())]++;
      }
    }
    final inside = widget.data.where((d) => d >= widget.value.start && d <= widget.value.end).length;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(widget.label, style: BefText.style(context, weight: FontWeight.w500)),
            ),
            Semantics(
              liveRegion: true,
              child: Text(
                '$inside of ${widget.data.length} ${widget.noun}',
                style: BefText.style(context, color: c.mutedForeground),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Directionality(
          textDirection: TextDirection.ltr,
          child: LayoutBuilder(
            builder: (context, box) {
              final w = box.maxWidth;
              double at(double dx) => _min + ((dx - 10) / (w - 20)).clamp(0, 1) * (_max - _min);
              bool nearLow(double dx) {
                final v = at(dx), r = widget.value;
                return r.start == r.end ? v < r.start : (v - r.start).abs() <= (v - r.end).abs();
              }

              return GestureDetector(
                behavior: HitTestBehavior.opaque,
                onTapUp: (d) => _set(nearLow(d.localPosition.dx), at(d.localPosition.dx)),
                onHorizontalDragStart: (d) => _low = nearLow(d.localPosition.dx),
                onHorizontalDragUpdate: (d) => _set(_low ?? true, at(d.localPosition.dx)),
                onHorizontalDragEnd: (_) => _low = null,
                child: SizedBox(
                  height: 102,
                  child: Stack(
                    clipBehavior: Clip.none,
                    children: [
                      Positioned.fill(
                        left: 10,
                        right: 10,
                        bottom: 22,
                        child: ExcludeSemantics(
                          child: CustomPaint(
                            painter: _Bars(
                              bars,
                              (widget.value.start - _min) / (_max - _min),
                              (widget.value.end - _min) / (_max - _min),
                              c.primary,
                              c.foreground.withValues(alpha: 0.15),
                              c.secondary,
                            ),
                          ),
                        ),
                      ),
                      _handle(true, w),
                      _handle(false, w),
                    ],
                  ),
                ),
              );
            },
          ),
        ),
        const SizedBox(height: 4),
        Row(
          children: [
            for (final low in [true, false]) ...[
              if (!low)
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 8),
                  child: Text('to', style: BefText.style(context, size: 12, color: c.mutedForeground)),
                ),
              Expanded(
                child: BefInput(
                  // a new key when the range moves, so the box shows the new number
                  key: ValueKey('$low ${low ? widget.value.start : widget.value.end}'),
                  initialValue: _plain(low ? widget.value.start : widget.value.end),
                  keyboardType: const TextInputType.numberWithOptions(decimal: true),
                  semanticLabel: '${widget.label}, ${low ? 'from' : 'to'}',
                  onSubmitted: (t) {
                    final v = double.tryParse(t.trim());
                    if (v != null) _set(low, v);
                  },
                ),
              ),
            ],
          ],
        ),
      ],
    );
  }

  String _plain(double v) => v == v.roundToDouble() ? v.toInt().toString() : v.toString();
}

/// Quiet bars for everything, then solid ones cut to the chosen range, so the edge can fall inside a bar.
class _Bars extends CustomPainter {
  _Bars(this.bars, this.from, this.to, this.on, this.off, this.track);
  final List<int> bars;
  final double from, to;
  final Color on, off, track;

  @override
  void paint(Canvas canvas, Size size) {
    final top = bars.fold(1, math.max);
    final w = size.width / bars.length;
    void draw(Color color) {
      for (var i = 0; i < bars.length; i++) {
        if (bars[i] == 0) continue;
        final h = math.max(2.0, bars[i] / top * (size.height - 3));
        canvas.drawRRect(
          RRect.fromRectAndCorners(
            Rect.fromLTRB(i * w + 1, size.height - 3 - h, (i + 1) * w - 1, size.height - 3),
            topLeft: const Radius.circular(2),
            topRight: const Radius.circular(2),
          ),
          Paint()..color = color,
        );
      }
    }

    draw(off);
    canvas.drawRect(Rect.fromLTRB(0, size.height - 3, size.width, size.height + 3), Paint()..color = track);
    canvas.save();
    canvas.clipRect(Rect.fromLTRB(from * size.width, 0, to * size.width, size.height + 3));
    draw(on);
    canvas.drawRect(Rect.fromLTRB(0, size.height - 3, size.width, size.height + 3), Paint()..color = on);
    canvas.restore();
  }

  @override
  bool shouldRepaint(_Bars old) => true;
}
