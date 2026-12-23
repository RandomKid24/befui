import 'package:flutter/material.dart';

import '../befui/hierarchy.dart';
import '../befui/icons.dart';

Widget example(BuildContext context) => const _Demo();

const _company = [
  BefHierarchyNode(
    id: 'co',
    label: 'Northwind Retail',
    description: 'Meera Iyer, CEO',
    icon: BefIcons.building,
    value: 3,
    children: [
      BefHierarchyNode(
        id: 'eng',
        label: 'Engineering',
        description: 'Aarav Mehta',
        icon: BefIcons.layers,
        value: 2,
        children: [
          BefHierarchyNode(
            id: 'platform',
            label: 'Platform',
            description: 'Rohan Das',
            value: 4,
            children: [
              BefHierarchyNode(id: 'infra', label: 'Infrastructure', value: 6),
              BefHierarchyNode(id: 'security', label: 'Security', value: 3),
            ],
          ),
          BefHierarchyNode(id: 'mobile', label: 'Mobile apps', description: 'Diya Rao', value: 9),
          BefHierarchyNode(id: 'qa', label: 'Quality', value: 5),
        ],
      ),
      BefHierarchyNode(
        id: 'ops',
        label: 'Operations',
        description: 'Kabir Shah',
        icon: BefIcons.briefcase,
        value: 4,
        children: [
          BefHierarchyNode(id: 'warehouse', label: 'Warehouse', value: 22),
          BefHierarchyNode(id: 'support', label: 'Customer support', value: 14),
        ],
      ),
      BefHierarchyNode(
        id: 'people',
        label: 'People',
        description: 'Isha Nair',
        icon: BefIcons.users,
        value: 6,
      ),
    ],
  ),
];

class _Demo extends StatefulWidget {
  const _Demo();
  @override
  State<_Demo> createState() => _DemoState();
}

class _DemoState extends State<_Demo> {
  String _selected = 'security';
  List<BefHierarchyNode> _nodes = _company;

  @override
  Widget build(BuildContext context) => BefHierarchy(
    nodes: _nodes,
    onMove: (move, next) => setState(() => _nodes = move.parent == null ? _nodes : next),
    selected: _selected,
    onSelect: (node, path) => setState(() => _selected = node.id),
    openLevels: 2,
    searchable: true,
    searchPlaceholder: 'Search departments',
    valueLabel: 'people',
  );
}
