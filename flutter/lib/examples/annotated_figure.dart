import 'package:flutter/material.dart';

import '../befui/annotated_figure.dart';
import '../befui/theme.dart';

Widget example(BuildContext context) => StatefulBuilder(
  builder: (context, set) => BefAnnotatedFigure(
    width: 380,
    height: 250,
    value: _part,
    onChanged: (id) => set(() => _part = id),
    points: const [
      BefFigurePoint(id: 'tank', x: 92, y: 66, label: 'Water tank', note: '1.8 litres left'),
      BefFigurePoint(
        id: 'boiler',
        x: 168,
        y: 110,
        label: 'Boiler',
        state: 'Too hot',
        note: '138 °C',
        tone: BefFigureTone.destructive,
      ),
      BefFigurePoint(
        id: 'pump',
        x: 92,
        y: 168,
        label: 'Pump',
        state: 'Normal',
        note: '9.1 bar',
        tone: BefFigureTone.success,
      ),
      BefFigurePoint(
        id: 'group',
        x: 250,
        y: 104,
        label: 'Group head',
        state: 'Normal',
        note: '92 °C',
        tone: BefFigureTone.success,
      ),
      BefFigurePoint(
        id: 'wand',
        x: 322,
        y: 152,
        label: 'Steam wand',
        state: 'Clean soon',
        note: '41 uses',
        tone: BefFigureTone.warning,
      ),
    ],
    child: CustomPaint(painter: _Machine(context.bef.foreground, context.bef.muted, context.bef.background)),
  ),
);

String _part = 'boiler';

/// A coffee machine from the side, 380 by 250.
class _Machine extends CustomPainter {
  _Machine(this.ink, this.body, this.inside);
  final Color ink, body, inside;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 380);
    final line = Paint()
      ..color = ink.withValues(alpha: 0.7)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5
      ..strokeJoin = StrokeJoin.round;
    void shape(Path p, Color fill) => canvas
      ..drawPath(p, Paint()..color = fill)
      ..drawPath(p, line);
    Path poly(List<double> xy) =>
        Path()..addPolygon([for (var i = 0; i < xy.length; i += 2) Offset(xy[i], xy[i + 1])], true);
    Path box(double x, double y, double w, double h, double r) =>
        Path()..addRRect(RRect.fromRectAndRadius(Rect.fromLTWH(x, y, w, h), Radius.circular(r)));
    void wire(List<double> xy) => canvas.drawPath(
      Path()..addPolygon([for (var i = 0; i < xy.length; i += 2) Offset(xy[i], xy[i + 1])], false),
      line,
    );

    shape(poly([44, 34, 296, 34, 296, 90, 262, 90, 262, 202, 44, 202]), body);
    shape(poly([34, 202, 334, 202, 334, 216, 34, 216]), body);
    wire([52, 216, 52, 230]);
    wire([318, 216, 318, 230]);
    wire([92, 138, 92, 154]);
    wire([116, 169, 169, 169, 169, 150]);
    wire([196, 96, 230, 96]);
    shape(box(58, 46, 68, 92, 4), inside);
    shape(box(142, 72, 54, 78, 27), inside);
    for (final y in [88.0, 100.0, 112.0, 124.0]) {
      wire([152, y, 186, y]);
    }
    shape(box(70, 154, 46, 30, 3), inside);
    shape(poly([224, 84, 278, 84, 278, 110, 268, 122, 234, 122, 224, 110]), inside);
    shape(poly([236, 122, 266, 122, 266, 134, 236, 134]), inside);
    wire([296, 62, 322, 62, 322, 128, 330, 162]);
    shape(box(236, 166, 30, 30, 2), inside);
  }

  @override
  bool shouldRepaint(_Machine old) => old.ink != ink;
}
