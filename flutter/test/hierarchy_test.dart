import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:befui_flutter/befui/hierarchy.dart';
import 'package:befui_flutter/befui/tree_select.dart';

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

  String shape(List<BefHierarchyNode> list) =>
      list.map((n) => n.children.isEmpty ? n.id : '${n.id}(${shape(n.children)})').join(' ');

  test('befMoveNode puts a node where it was dropped, and never inside itself', () {
    expect(shape(befMoveNode(_nodes, (id: 'infra', parent: 'eng', index: 2))), 'co(eng(sec infra) ops(wh))');
    expect(shape(befMoveNode(_nodes, (id: 'wh', parent: 'sec', index: 0))), 'co(eng(infra sec(wh)) ops)');
    expect(shape(befMoveNode(_nodes, (id: 'ops', parent: null, index: 0))), 'ops(wh) co(eng(infra sec))');
    expect(befMoveNode(_nodes, (id: 'eng', parent: 'sec', index: 0)), same(_nodes));
  });

  testWidgets('a row is moved by drag and by Alt with the arrows', (t) async {
    var nodes = _nodes;
    await t.pumpWidget(
      framed(
        (_) => StatefulBuilder(
          builder: (context, set) =>
              BefHierarchy(nodes: nodes, openLevels: 3, onMove: (_, next) => set(() => nodes = next)),
        ),
      ),
    );
    // the test platform is Android, so a drag starts with a long press
    final g = await t.startGesture(t.getCenter(find.text('Warehouse')));
    await t.pump(const Duration(milliseconds: 600));
    await g.moveTo(t.getCenter(find.text('Security')) + const Offset(0, 4));
    await t.pump();
    await g.moveTo(t.getCenter(find.text('Security')));
    await t.pump();
    await g.up();
    await t.pumpAndSettle();
    expect(shape(nodes), 'co(eng(infra sec(wh)) ops)');

    Focus.of(t.element(find.text('Operations'))).requestFocus();
    await t.pump();
    await t.sendKeyDownEvent(LogicalKeyboardKey.altLeft);
    await t.sendKeyEvent(LogicalKeyboardKey.arrowUp);
    await t.sendKeyUpEvent(LogicalKeyboardKey.altLeft);
    await t.pumpAndSettle();
    expect(shape(nodes), 'co(ops eng(infra sec(wh)))');
  });

  testWidgets('tree select: ticking a parent ticks everything under it', (t) async {
    var value = <String>{};
    await t.pumpWidget(
      framed(
        (_) => StatefulBuilder(
          builder: (context, set) => BefTreeSelect(
            nodes: _nodes,
            value: value,
            multiple: true,
            openLevels: 3,
            placeholder: 'Pick teams',
            onChanged: (v) => set(() => value = v),
          ),
        ),
      ),
    );
    await t.tap(find.text('Pick teams'));
    await t.pumpAndSettle();
    await t.tap(find.text('Engineering'));
    await t.pumpAndSettle();
    expect(value, {'infra', 'sec', 'eng'});
    expect(find.text('1 picked'), findsOneWidget);
    await t.tap(find.text('Security'));
    await t.pumpAndSettle();
    expect(value, {'infra'});
  });

  testWidgets('tree select: one pick closes it', (t) async {
    var value = <String>{};
    await t.pumpWidget(
      framed((_) => BefTreeSelect(nodes: _nodes, value: value, openLevels: 3, onChanged: (v) => value = v)),
    );
    await t.tap(find.text('Select'));
    await t.pumpAndSettle();
    await t.tap(find.text('Security'));
    await t.pumpAndSettle();
    expect(value, {'sec'});
    expect(find.text('Security'), findsNothing);
  });
}
