import 'package:flutter/material.dart';

import 'core.dart';
import 'dropdown_menu.dart';
import 'hierarchy.dart';
import 'icons.dart';
import 'theme.dart';

/// A form field that picks from a tree: a department, a location, a category. One, or many with tick boxes.
class BefTreeSelect extends StatefulWidget {
  const BefTreeSelect({
    super.key,
    required this.nodes,
    required this.value,
    required this.onChanged,
    this.multiple = false,
    this.placeholder = 'Select',
    this.searchPlaceholder = 'Search',
    this.openLevels = 1,
    this.enabled = true,
  });
  final List<BefHierarchyNode> nodes;

  /// Picked ids. Without [multiple] it holds one id at most.
  final Set<String> value;
  final ValueChanged<Set<String>> onChanged;

  /// Tick boxes: ticking a parent ticks everything under it.
  final bool multiple;
  final String placeholder, searchPlaceholder;

  /// How many levels are open when the list opens.
  final int openLevels;
  final bool enabled;

  @override
  State<BefTreeSelect> createState() => _BefTreeSelectState();
}

/// The picked nodes with their parent. A picked parent stands for what is under it, so its children are left out.
Iterable<(BefHierarchyNode, BefHierarchyNode?)> _picked(
  List<BefHierarchyNode> nodes,
  Set<String> ids, [
  BefHierarchyNode? parent,
]) => nodes.expand((n) => ids.contains(n.id) ? [(n, parent)] : _picked(n.children, ids, n));

class _BefTreeSelectState extends State<BefTreeSelect> {
  final _menu = MenuController();

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    final chosen = _picked(widget.nodes, widget.value).toList();
    final label = chosen.isEmpty ? widget.placeholder : chosen.take(2).map((x) => x.$1.label).join(', ');
    final parent = !widget.multiple && chosen.isNotEmpty ? chosen.first.$2 : null;
    return LayoutBuilder(
      builder: (context, box) {
        final width = box.maxWidth.isFinite ? box.maxWidth : 280.0;
        return MenuAnchor(
          controller: _menu,
          style: befMenuStyle(context, minWidth: width),
          alignmentOffset: const Offset(0, 6),
          // ponytail: a menu under the field on every screen; open it in showBefBottomSheet if long trees are searched on phones
          menuChildren: [
            SizedBox(
              width: width - 8,
              child: Padding(
                padding: const EdgeInsets.all(4),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    ConstrainedBox(
                      constraints: const BoxConstraints(maxHeight: 320),
                      child: SingleChildScrollView(
                        primary: false, // the menu around it has the primary one
                        child: BefHierarchy(
                          nodes: widget.nodes,
                          searchable: true,
                          searchPlaceholder: widget.searchPlaceholder,
                          openLevels: widget.openLevels,
                          checked: widget.multiple ? widget.value : null,
                          onCheck: widget.onChanged,
                          selected: widget.multiple ? null : widget.value.firstOrNull,
                          onSelect: (node, _) {
                            widget.onChanged({node.id});
                            _menu.close();
                          },
                        ),
                      ),
                    ),
                    if (widget.multiple)
                      Padding(
                        padding: const EdgeInsets.fromLTRB(8, 8, 8, 4),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              chosen.isEmpty ? 'Nothing picked' : '${chosen.length} picked',
                              style: BefText.style(context, size: 13, color: c.mutedForeground),
                            ),
                            BefPressable(
                              enabled: widget.value.isNotEmpty,
                              onPressed: () => widget.onChanged({}),
                              builder: (context, _) => Text(
                                'Clear',
                                style: BefText.style(
                                  context,
                                  size: 13,
                                  weight: FontWeight.w500,
                                  color: befOpacity(c.foreground, widget.value.isEmpty ? 0.5 : 1),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                  ],
                ),
              ),
            ),
          ],
          builder: (context, menu, _) => Opacity(
            opacity: widget.enabled ? 1 : 0.5,
            child: BefPressable(
              pressScale: 1,
              enabled: widget.enabled,
              onPressed: () => menu.isOpen ? menu.close() : menu.open(),
              builder: (context, s) => Container(
                height: 36,
                padding: const EdgeInsets.symmetric(horizontal: 12),
                decoration: BoxDecoration(
                  color: c.background,
                  borderRadius: BorderRadius.circular(BefRadius.md),
                  border: Border.all(
                    color: menu.isOpen || s.contains(WidgetState.focused)
                        ? c.ring
                        : s.contains(WidgetState.hovered)
                        ? befOpacity(c.mutedForeground, 0.4)
                        : c.input,
                  ),
                  boxShadow: menu.isOpen
                      ? [BoxShadow(color: befOpacity(c.ring, 0.15), spreadRadius: 3)]
                      : null,
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: Text.rich(
                        TextSpan(
                          text: label,
                          children: [
                            if (parent != null)
                              TextSpan(
                                text: ' in ${parent.label}',
                                style: TextStyle(color: c.mutedForeground),
                              ),
                          ],
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: BefText.style(
                          context,
                          color: chosen.isEmpty ? c.mutedForeground : c.foreground,
                        ),
                      ),
                    ),
                    if (chosen.length > 2) ...[
                      const SizedBox(width: 8),
                      Text(
                        '+${chosen.length - 2}',
                        style: BefText.style(context, size: 12, color: c.mutedForeground),
                      ),
                    ],
                    const SizedBox(width: 8),
                    BefIcon(BefIcons.chevronDown, size: 16, color: c.mutedForeground),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}
