import 'package:flutter/material.dart';

import '../befui/icons.dart';
import '../befui/input.dart';
import '../befui/qr_code.dart';

Widget example(BuildContext context) => StatefulBuilder(
  builder: (context, set) => Column(
    mainAxisSize: MainAxisSize.min,
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Row(
        crossAxisAlignment: CrossAxisAlignment.end,
        children: [
          BefQrCode(value: _link.isEmpty ? ' ' : _link, semanticLabel: 'Scan to open the link'),
          const SizedBox(width: 24),
          const BefQrCode(
            value: 'WIFI:T:WPA;S:Studio guest;P:open-the-door;;',
            size: 112,
            semanticLabel: 'Scan to join the guest Wi-Fi',
            child: BefIcon(BefIcons.wifi, size: 18, color: Color(0xFF0F172A)),
          ),
        ],
      ),
      const SizedBox(height: 16),
      BefInput(initialValue: _link, semanticLabel: 'Link', onChanged: (v) => set(() => _link = v)),
    ],
  ),
);

String _link = 'https://befui.vercel.app';
