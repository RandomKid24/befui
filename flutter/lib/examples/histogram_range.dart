import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../befui/histogram_range.dart';

Widget example(BuildContext context) => StatefulBuilder(
  builder: (context, set) => BefHistogramRange(
    label: 'Price per night',
    noun: 'stays',
    data: _prices,
    min: 500,
    max: 13000,
    step: 50,
    value: _price,
    format: (v) => '₹${v.toInt()}',
    onChanged: (v) => set(() => _price = v),
  ),
);

RangeValues _price = const RangeValues(2000, 6500);

/// 240 nightly prices, most of them low with a long tail.
final _prices = [
  for (var i = 0; i < 240; i++)
    ((900 + math.pow((math.sin(i * 12.9898) * 43758.5453).abs() % 1, 2.2) * 11000 + (i * 37 % 23) * 60) / 50)
            .round() *
        50,
];
