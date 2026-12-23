import 'package:flutter/material.dart';

import '../befui/editable_grid.dart';

Widget example(BuildContext context) => StatefulBuilder(
  builder: (context, set) => BefEditableGrid(
    columns: [
      BefGridColumn(
        key: 'item',
        label: 'Item',
        width: 150,
        validate: (v) => v == '' ? 'Give the item a name' : null,
      ),
      const BefGridColumn(key: 'qty', label: 'In stock', number: true, width: 104),
      BefGridColumn(key: 'price', label: 'Price', number: true, width: 104, format: (v) => '₹$v'),
    ],
    rows: _rows,
    newRow: () => {'item': '', 'qty': 0, 'price': 0},
    onChanged: (v) => set(() => _rows = v),
  ),
);

List<Map<String, Object>> _rows = [
  {'item': 'Copper wire', 'qty': 140, 'price': 820},
  {'item': 'Junction box', 'qty': 65, 'price': 48},
  {'item': 'Cable ties', 'qty': 'twelve', 'price': 310},
  {'item': 'Conduit pipe', 'qty': 210, 'price': 92},
];
