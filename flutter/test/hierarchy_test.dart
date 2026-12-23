import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:befui_flutter/befui/hierarchy.dart';

import 'support.dart';

const _nodes = [
  BefHierarchyNode(
    id: 'co',
    label: 'Company',
    value: 1,
    children: [
      BefHierarchyNode(
        id: 'eng',
        label: 'Engineering',
        value: 2,
        children: [
          BefHierarchyNode(id: 'infra', label: 'Infrastructure', value: 6),
          BefHierarchyNode(id: 'sec', label: 'Security', value: 3),
        ],
      ),
      BefHierarchyNode(
        id: 'ops',
        label: 'Operations',
        children: [BefHierarchyNode(id: 'wh', label: 'Warehouse', value: 20)],
      ),
    ],
  ),
];

void main() {
  Future<void> show(WidgetTester t, {String? selected, void Function(String path)? onSelect}) => t.pumpWidget(
    framed(
      (_) => BefHierarchy(
        nodes: _nodes,
        selected: selected,
        searchable: true,
        onSelect: onSelect == null ? null : (n, path) => onSelect(path.map((x) => x.id).join('/')),
      ),
    ),
  );

  testWidgets('adds values up the tree and opens the way to the selected node', (t) async {
    await show(t, selected: 'sec');
    expect(find.text('32'), findsOneWidget); // 1 + 2 + 6 + 3 + 20
    expect(find.text('11'), findsOneWidget); // 2 + 6 + 3
    expect(find.text('Security'), findsOneWidget);
    expect(find.text('Warehouse'), findsNothing);
  });

  testWidgets('selecting gives the path and opens the branch', (t) async {
    final picked = <String>[];
    await show(t, onSelect: picked.add);
    await t.tap(find.text('Operations'));
    await t.pumpAndSettle();
    await t.tap(find.text('Warehouse'));
    expect(picked, ['co/ops', 'co/ops/wh']);
  });

  testWidgets('search keeps the parents of a match', (t) async {
    await show(t);
    await t.enterText(find.byType(EditableText), 'secur');
    await t.pumpAndSettle();
    expect(find.text('Engineering'), findsOneWidget);
    expect(find.text('Security'), findsOneWidget);
    expect(find.text('Operations'), findsNothing);
    await t.enterText(find.byType(EditableText), 'zzz');
    await t.pumpAndSettle();
    expect(find.textContaining('Nothing matches'), findsOneWidget);
  });
}
