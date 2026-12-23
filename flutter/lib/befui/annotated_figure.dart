import 'package:flutter/material.dart';

import 'core.dart';
import 'theme.dart';

enum BefFigureTone { neutral, success, warning, destructive }

@immutable
class BefFigurePoint {
  const BefFigurePoint({
    required this.id,
    required this.x,
    required this.y,
    required this.label,
    this.note,
    this.state,
    this.tone = BefFigureTone.neutral,
  });
  final String id;

  /// Where the part is on the figure, in the figure's own units.
  final double x, y;
  final String label;

  /// Second line, such as a reading.
  final String? note;

  /// The word behind the colour, such as "Too hot".
  final String? state;
  final BefFigureTone tone;
}

/// A drawing or photo with its parts named: numbered pins on the figure, the same numbers in a list below.
/// ponytail: the web version also has side labels joined by lines in wide spaces; add that layout here when tablets need it.
class BefAnnotatedFigure extends StatelessWidget {
  const BefAnnotatedFigure({
    super.key,
    required this.child,
    required this.width,
    required this.height,
    required this.points,
    this.value,
    this.onChanged,
  });

  /// A [CustomPaint], an [Image] or anything that fills its box.
  final Widget child;

  /// The figure's own size: the units [BefFigurePoint.x] and [BefFigurePoint.y] are given in.
  final double width, height;
  final List<BefFigurePoint> points;
  final String? value;
  final ValueChanged<String>? onChanged;

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    Color dot(BefFigureTone t) => switch (t) {
      BefFigureTone.neutral => c.foreground,
      BefFigureTone.success => c.success,
      BefFigureTone.warning => c.warning,
      BefFigureTone.destructive => c.destructive,
    };
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Directionality(
          textDirection: TextDirection.ltr,
          child: AspectRatio(
            aspectRatio: width / height,
            child: LayoutBuilder(
              builder: (context, box) => Stack(
                clipBehavior: Clip.none,
                children: [
                  Positioned.fill(child: child),
                  for (final (i, p) in points.indexed)
                    Positioned(
                      left: p.x / width * box.maxWidth - 12,
                      top: p.y / height * box.maxHeight - 12,
                      // the pins repeat the list for touch; screen readers use the list
                      child: ExcludeSemantics(
                        child: GestureDetector(
                          onTap: onChanged == null ? null : () => onChanged!(p.id),
                          child: Container(
                            width: 24,
                            height: 24,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: dot(p.tone),
                              border: Border.all(
                                color: value == p.id ? c.primary : c.background,
                                width: value == p.id ? 3 : 2,
                              ),
                            ),
                            child: Text(
                              '${i + 1}',
                              style: BefText.style(
                                context,
                                size: 11,
                                weight: FontWeight.w600,
                                color: c.background,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(height: 12),
        for (final (i, p) in points.indexed)
          BefPressable(
            enabled: onChanged != null,
            onPressed: onChanged == null ? null : () => onChanged!(p.id),
            pressScale: 1,
            builder: (context, states) => Semantics(
              selected: value == p.id,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(6),
                  border: Border.all(color: value == p.id ? c.primary : Colors.transparent),
                  color: states.contains(WidgetState.hovered) ? c.secondary : null,
                  boxShadow: states.contains(WidgetState.focused) ? befFocusRing(context) : null,
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    SizedBox(
                      width: 16,
                      child: Text(
                        '${i + 1}',
                        textAlign: TextAlign.end,
                        style: BefText.style(
                          context,
                          size: 12,
                          weight: FontWeight.w600,
                          color: c.mutedForeground,
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(p.label, style: BefText.style(context, size: 13, weight: FontWeight.w500)),
                          if (p.state != null || p.note != null)
                            Text(
                              [?p.state, ?p.note].join(', '),
                              style: BefText.style(
                                context,
                                size: 12,
                                color: p.tone == BefFigureTone.neutral ? c.mutedForeground : dot(p.tone),
                              ),
                            ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
      ],
    );
  }
}
