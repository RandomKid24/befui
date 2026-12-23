import 'dart:convert';
import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'theme.dart';

/// Error correction: how much of the code can be dirty or covered and still scan. low 7%, medium 15%, quartile 25%, high 30%.
enum BefQrLevel { low, medium, quartile, high }

// From the QR standard, by version 1 to 20: error-correction bytes per block, and number of blocks.
const _ec = [
  [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28],
  [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26],
  [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30],
  [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28],
];
const _blocks = [
  [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8],
  [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16],
  [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20],
  [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25],
];
const _format = [1, 0, 3, 2];

int _rawBits(int v) {
  var n = (16 * v + 128) * v + 64;
  if (v >= 2) {
    final a = v ~/ 7 + 2;
    n -= (25 * a - 10) * a - 55;
    if (v >= 7) n -= 36;
  }
  return n;
}

int _capacity(int v, int l) => _rawBits(v) ~/ 8 - _ec[l][v - 1] * _blocks[l][v - 1];

int _mul(int a, int b) {
  var r = 0;
  for (var i = 7; i >= 0; i--) {
    r = (r << 1) ^ ((r >> 7) * 0x11d);
    r ^= ((b >> i) & 1) * a;
  }
  return r;
}

List<int> _generator(int n) {
  final g = List.filled(n, 0)..[n - 1] = 1;
  var root = 1;
  for (var i = 0; i < n; i++) {
    for (var j = 0; j < n; j++) {
      g[j] = _mul(g[j], root);
      if (j + 1 < n) g[j] ^= g[j + 1];
    }
    root = _mul(root, 2);
  }
  return g;
}

List<int> _remainder(List<int> data, List<int> g) {
  final r = List.filled(g.length, 0, growable: true);
  for (final b in data) {
    final f = b ^ r.removeAt(0);
    r.add(0);
    for (var i = 0; i < g.length; i++) {
      r[i] ^= _mul(g[i], f);
    }
  }
  return r;
}

bool _mask(int m, int x, int y) => switch (m) {
  0 => (x + y) % 2 == 0,
  1 => y % 2 == 0,
  2 => x % 3 == 0,
  3 => (x + y) % 3 == 0,
  4 => (x ~/ 3 + y ~/ 2) % 2 == 0,
  5 => (x * y) % 2 + (x * y) % 3 == 0,
  6 => ((x * y) % 2 + (x * y) % 3) % 2 == 0,
  _ => ((x + y) % 2 + (x * y) % 3) % 2 == 0,
};

/// The modules of a QR code as rows of booleans (true is dark), or null when the text does not fit (about 660 bytes at medium).
List<List<bool>>? befQrMatrix(String text, [BefQrLevel level = BefQrLevel.medium]) {
  final l = level.index;
  final bytes = utf8.encode(text);
  var v = 1;
  while (v <= 20 && ((4 + (v < 10 ? 8 : 16) + bytes.length * 8) / 8).ceil() > _capacity(v, l)) {
    v++;
  }
  if (v > 20) return null; // ponytail: versions 1 to 20; extend the tables to 40 for longer texts

  final bits = <int>[];
  void put(int val, int len) {
    for (var i = len - 1; i >= 0; i--) {
      bits.add((val >> i) & 1);
    }
  }

  put(4, 4);
  put(bytes.length, v < 10 ? 8 : 16);
  for (final b in bytes) {
    put(b, 8);
  }
  final cap = _capacity(v, l) * 8;
  put(0, math.min(4, cap - bits.length));
  put(0, (8 - bits.length % 8) % 8);
  for (var pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) {
    put(pad, 8);
  }
  final data = [for (var i = 0; i < cap; i += 8) bits.sublist(i, i + 8).fold(0, (a, b) => (a << 1) | b)];

  final count = _blocks[l][v - 1], ec = _ec[l][v - 1], total = _rawBits(v) ~/ 8;
  final short = count - total % count, len = total ~/ count - ec;
  final g = _generator(ec);
  final parts = <(List<int>, List<int>)>[];
  for (var i = 0, k = 0; i < count; i++) {
    final end = k + len + (i < short ? 0 : 1);
    final d = data.sublist(k, end);
    parts.add((d, _remainder(d, g)));
    k = end;
  }
  final words = [
    for (var i = 0; i <= len; i++)
      for (final p in parts)
        if (i < p.$1.length) p.$1[i],
    for (var i = 0; i < ec; i++)
      for (final p in parts) p.$2[i],
  ];

  final n = v * 4 + 17;
  final m = List.generate(n, (_) => List.filled(n, false));
  final fixed = List.generate(n, (_) => List.filled(n, false));
  void set(int x, int y, bool dark) {
    if (x < 0 || y < 0 || x >= n || y >= n) return;
    m[y][x] = dark;
    fixed[y][x] = true;
  }

  for (var i = 0; i < n; i++) {
    set(6, i, i.isEven);
    set(i, 6, i.isEven);
  }
  for (final (cx, cy) in [(3, 3), (n - 4, 3), (3, n - 4)]) {
    for (var dy = -4; dy <= 4; dy++) {
      for (var dx = -4; dx <= 4; dx++) {
        final d = math.max(dx.abs(), dy.abs());
        set(cx + dx, cy + dy, d != 2 && d != 4);
      }
    }
  }
  if (v >= 2) {
    final a = v ~/ 7 + 2, gap = ((n - 13) / (a * 2 - 2)).ceil() * 2;
    final pos = [6, for (var i = 0; i < a - 1; i++) n - 7 - (a - 2 - i) * gap];
    for (var i = 0; i < a; i++) {
      for (var j = 0; j < a; j++) {
        if ((i == 0 && j == 0) || (i == 0 && j == a - 1) || (i == a - 1 && j == 0)) continue;
        for (var dy = -2; dy <= 2; dy++) {
          for (var dx = -2; dx <= 2; dx++) {
            set(pos[i] + dx, pos[j] + dy, math.max(dx.abs(), dy.abs()) != 1);
          }
        }
      }
    }
  }
  void drawFormat(int mask) {
    final f = (_format[l] << 3) | mask;
    var r = f;
    for (var i = 0; i < 10; i++) {
      r = (r << 1) ^ ((r >> 9) * 0x537);
    }
    final b = ((f << 10) | r) ^ 0x5412;
    bool bit(int i) => (b >> i) & 1 == 1;
    for (var i = 0; i <= 5; i++) {
      set(8, i, bit(i));
    }
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (var i = 9; i < 15; i++) {
      set(14 - i, 8, bit(i));
    }
    for (var i = 0; i < 8; i++) {
      set(n - 1 - i, 8, bit(i));
    }
    for (var i = 8; i < 15; i++) {
      set(8, n - 15 + i, bit(i));
    }
    set(8, n - 8, true);
  }

  drawFormat(0);
  if (v >= 7) {
    var r = v;
    for (var i = 0; i < 12; i++) {
      r = (r << 1) ^ ((r >> 11) * 0x1f25);
    }
    final b = (v << 12) | r;
    for (var i = 0; i < 18; i++) {
      final d = (b >> i) & 1 == 1, x = n - 11 + i % 3, y = i ~/ 3;
      set(x, y, d);
      set(y, x, d);
    }
  }

  var k = 0;
  for (var right = n - 1; right >= 1; right -= 2) {
    if (right == 6) right = 5;
    for (var vert = 0; vert < n; vert++) {
      for (var j = 0; j < 2; j++) {
        final x = right - j, y = (right + 1) & 2 == 0 ? n - 1 - vert : vert;
        if (!fixed[y][x] && k < words.length * 8) {
          m[y][x] = (words[k >> 3] >> (7 - (k & 7))) & 1 == 1;
          k++;
        }
      }
    }
  }
  void flip(int mask) {
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        if (!fixed[y][x] && _mask(mask, x, y)) m[y][x] = !m[y][x];
      }
    }
  }

  var best = 0, low = double.maxFinite.toInt();
  for (var i = 0; i < 8; i++) {
    flip(i);
    drawFormat(i);
    final p = _penalty(m);
    if (p < low) {
      low = p;
      best = i;
    }
    flip(i);
  }
  flip(best);
  drawFormat(best);
  return m;
}

/// How hard a pattern is to scan: long runs, solid blocks, shapes that look like a corner, and too much of one shade.
int _penalty(List<List<bool>> m) {
  final n = m.length;
  var p = 0, dark = 0;
  for (final get in <bool Function(int, int)>[(i, j) => m[i][j], (i, j) => m[j][i]]) {
    for (var i = 0; i < n; i++) {
      var run = 1;
      for (var j = 1; j <= n; j++) {
        if (j < n && get(i, j) == get(i, j - 1)) {
          run++;
        } else {
          if (run >= 5) p += run - 2;
          run = 1;
        }
      }
      final line = [for (var j = 0; j < n; j++) get(i, j) ? '1' : '0'].join();
      for (final shape in ['10111010000', '00001011101']) {
        for (var at = line.indexOf(shape); at >= 0; at = line.indexOf(shape, at + 1)) {
          p += 40;
        }
      }
    }
  }
  for (var y = 0; y < n; y++) {
    for (var x = 0; x < n; x++) {
      if (m[y][x]) dark++;
      if (y + 1 < n &&
          x + 1 < n &&
          m[y][x] == m[y][x + 1] &&
          m[y][x] == m[y + 1][x] &&
          m[y][x] == m[y + 1][x + 1]) {
        p += 3;
      }
    }
  }
  return p + ((dark * 20 / (n * n) - 10).abs()).floor() * 10;
}

/// A QR code drawn on the device, with no package. It stays dark on white in both themes, because many scanners cannot read it reversed.
/// Give it a small mark as [child] and it steps up to the strongest error correction, so the covered middle does not matter.
class BefQrCode extends StatelessWidget {
  const BefQrCode({
    super.key,
    required this.value,
    required this.semanticLabel,
    this.level = BefQrLevel.medium,
    this.size = 160,
    this.child,
  });

  /// What it opens or contains: a link, a ticket number, Wi-Fi details.
  final String value;

  /// What scanning it does, for screen readers.
  final String semanticLabel;
  final BefQrLevel level;
  final double size;
  final Widget? child;

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    // ponytail: worked out on every build; keep the matrix in a State if a screen rebuilds a large code often
    final m = befQrMatrix(value, child == null ? level : BefQrLevel.high);
    if (m == null) {
      return Text(
        'This text is too long for a QR code. Use a short link instead.',
        style: BefText.style(context, color: c.destructive),
      );
    }
    return Semantics(
      image: true,
      label: semanticLabel,
      excludeSemantics: true,
      child: Container(
        width: size,
        height: size,
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: c.border),
        ),
        child: CustomPaint(
          painter: _QrPainter(m),
          child: child == null
              ? null
              : Center(
                  child: Container(
                    width: size * 0.2,
                    height: size * 0.2,
                    padding: EdgeInsets.all(size * 0.02),
                    decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(4)),
                    child: child,
                  ),
                ),
        ),
      ),
    );
  }
}

class _QrPainter extends CustomPainter {
  _QrPainter(this.m);
  final List<List<bool>> m;

  @override
  void paint(Canvas canvas, Size size) {
    final n = m.length + 8; // the standard asks for four empty modules on every side
    final s = size.width / n;
    final ink = Paint()..color = const Color(0xFF0F172A);
    for (var y = 0; y < m.length; y++) {
      for (var x = 0; x < m.length; x++) {
        // runs are drawn as one bar and a hair taller, so no seams show between modules
        if (!m[y][x] || (x > 0 && m[y][x - 1])) continue;
        var end = x;
        while (end < m.length && m[y][end]) {
          end++;
        }
        canvas.drawRect(Rect.fromLTRB((x + 4) * s, (y + 4) * s, (end + 4) * s, (y + 5) * s + 0.2), ink);
      }
    }
  }

  @override
  bool shouldRepaint(_QrPainter old) => old.m != m;
}
