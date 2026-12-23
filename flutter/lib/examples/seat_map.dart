import 'package:flutter/material.dart';

import '../befui/button.dart';
import '../befui/number_stepper.dart';
import '../befui/seat_map.dart';
import '../befui/theme.dart';

Widget example(BuildContext context) => StatefulBuilder(
  builder: (context, set) {
    final zone = {
      for (final r in _rows)
        for (final s in r.seats.nonNulls) s.id: s.zone,
    };
    final total = _seats.fold<num>(0, (n, id) => n + _zones.firstWhere((z) => z.id == zone[id]).price);
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 12,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            BefNumberStepper(value: _party, min: 1, max: 6, onChanged: (v) => set(() => _party = v)),
            BefButton(
              label: 'Seat us together',
              variant: BefButtonVariant.outline,
              onPressed: () => set(() => _seats = befFindSeats(_rows, _party)),
            ),
          ],
        ),
        const SizedBox(height: 20),
        BefSeatMap(
          rows: _rows,
          zones: _zones,
          value: _seats,
          max: 6,
          curve: 12,
          format: (p) => '₹$p',
          onChanged: (v) => set(() => _seats = v),
        ),
        const SizedBox(height: 16),
        Row(
          children: [
            Expanded(
              child: Text(
                _seats.isEmpty ? 'No seats chosen' : 'Seats ${_seats.join(', ')}',
                style: BefText.style(context, color: context.bef.mutedForeground),
              ),
            ),
            Text('₹$total', style: BefText.style(context, size: 18, weight: FontWeight.w600)),
          ],
        ),
      ],
    );
  },
);

int _party = 2;
List<String> _seats = ['B8', 'B9'];
const _zones = [
  BefSeatZone(id: 'front', name: 'Front', price: 900),
  BefSeatZone(id: 'rear', name: 'Rear', price: 550),
];
final _rows = [
  BefSeatRow.pattern('A', 'oox.xxoooo.oox', 'front'),
  BefSeatRow.pattern('B', 'ooo.xxxxoo.ooo', 'front'),
  BefSeatRow.pattern('C', 'xoo.oooxxo.oxx', 'front'),
  BefSeatRow.pattern('D', 'ooo.oooooo.ooo', 'rear'),
  BefSeatRow.pattern('E', 'xxo.ohhhho.ooo', 'rear'),
  BefSeatRow.pattern('F', 'wwo.oooooo.oww', 'rear'),
];
