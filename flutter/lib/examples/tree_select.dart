import 'package:flutter/material.dart';

import '../befui/hierarchy.dart';
import '../befui/label.dart';
import '../befui/tree_select.dart';

Widget example(BuildContext context) => const _Demo();

const _departments = [
  BefHierarchyNode(
    id: 'eng',
    label: 'Engineering',
    children: [
      BefHierarchyNode(
        id: 'platform',
        label: 'Platform',
        children: [
          BefHierarchyNode(id: 'infra', label: 'Infrastructure'),
          BefHierarchyNode(id: 'security', label: 'Security'),
        ],
      ),
      BefHierarchyNode(id: 'mobile', label: 'Mobile apps'),
      BefHierarchyNode(id: 'qa', label: 'Quality'),
    ],
  ),
  BefHierarchyNode(
    id: 'ops',
    label: 'Operations',
    children: [
      BefHierarchyNode(id: 'warehouse', label: 'Warehouse'),
      BefHierarchyNode(id: 'support', label: 'Customer support'),
    ],
  ),
  BefHierarchyNode(id: 'people', label: 'People'),
];

class _Demo extends StatefulWidget {
  const _Demo();
  @override
  State<_Demo> createState() => _DemoState();
}

class _DemoState extends State<_Demo> {
  Set<String> _one = {'security'};
  Set<String> _many = {'ops', 'warehouse', 'support', 'mobile'};

  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      const BefLabel('Department'),
      const SizedBox(height: 6),
      BefTreeSelect(
        nodes: _departments,
        value: _one,
        onChanged: (v) => setState(() => _one = v),
        placeholder: 'Choose a department',
        searchPlaceholder: 'Search departments',
      ),
      const SizedBox(height: 20),
      const BefLabel('Who can see this policy'),
      const SizedBox(height: 6),
      BefTreeSelect(
        nodes: _departments,
        value: _many,
        onChanged: (v) => setState(() => _many = v),
        multiple: true,
        placeholder: 'Choose departments',
        searchPlaceholder: 'Search departments',
      ),
    ],
  );
}
