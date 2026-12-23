// A widget that animates forever must not repaint the screen around it on every frame.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:befui_flutter/befui/ai_message.dart';
import 'package:befui_flutter/befui/core.dart';
import 'package:befui_flutter/befui/loader.dart';
import 'package:befui_flutter/befui/marquee.dart';
import 'package:befui_flutter/befui/shimmer_text.dart';
import 'package:befui_flutter/befui/skeleton.dart';
import 'package:befui_flutter/befui/status_dot.dart';
import 'package:befui_flutter/befui/thinking.dart';
import 'package:befui_flutter/befui/voice_wave.dart';

import 'support.dart';

class _Counter extends CustomPainter {
  int paints = 0;
  @override
  void paint(Canvas canvas, Size size) => paints++;
  @override
  bool shouldRepaint(_Counter old) => false;
}

void main() {
  final widgets = <String, Widget>{
    'spin': const BefSpin(child: SizedBox(width: 16, height: 16)),
    'skeleton': const BefSkeleton(width: 100, height: 16),
    'loader': const BefLoader(),
    'bar loader': const BefBarLoader(),
    'shimmer text': const BefShimmerText('Loading'),
    'status dot': const BefStatusDot(pulse: true),
    'thinking': const BefThinking(),
    'voice wave': const BefVoiceWave(active: true),
    'marquee': const BefMarquee(children: [Text('One'), Text('Two')]),
    'ai message': const BefAiMessage(streaming: true, child: Text('Hello')),
  };
  widgets.forEach((name, w) {
    testWidgets('$name leaves its neighbours alone', (t) async {
      final counter = _Counter();
      await t.pumpWidget(
        framed(
          (_) => Column(
            children: [
              w,
              CustomPaint(painter: counter, size: const Size(20, 20)),
            ],
          ),
        ),
      );
      await t.pump(const Duration(milliseconds: 500));
      final before = counter.paints;
      for (var i = 0; i < 10; i++) {
        await t.pump(const Duration(milliseconds: 16));
      }
      expect(counter.paints - before, 0);
    });
  });

  testWidgets('skeleton stands still with reduced motion', (t) async {
    await t.pumpWidget(
      framed(
        (_) => const MediaQuery(
          data: MediaQueryData(disableAnimations: true),
          child: BefSkeleton(width: 100, height: 16),
        ),
      ),
    );
    await t.pump();
    expect(t.binding.hasScheduledFrame, isFalse);
  });
}
