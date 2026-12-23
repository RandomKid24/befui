import 'package:flutter/material.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';

import 'checkbox.dart';
import 'core.dart';
import 'icons.dart';
import 'input.dart';
import 'theme.dart';

class BefHierarchyNode {
  const BefHierarchyNode({
    required this.id,
    required this.label,
    this.description,
    this.icon,
    this.value,
    this.meta,
    this.children = const [],
  });
  final String id, label;

  /// Quiet second line: who leads it, a code, a place.
  final String? description;
  final BefIconData? icon;

  /// This node's own number (people, money, stock). A parent shows its own plus everything under it.
  final num? value;

  /// Badge or status at the end of the row.
  final Widget? meta;
  final List<BefHierarchyNode> children;

  BefHierarchyNode withChildren(List<BefHierarchyNode> children) => BefHierarchyNode(
    id: id,
    label: label,
    description: description,
    icon: icon,
    value: value,
    meta: meta,
    children: children,
  );
}

/// Where a node went: under [parent] (the top level when it is null), before the item that was at [index].
typedef BefHierarchyMove = ({String id, String? parent, int index});

/// The tree with one node moved. Gives the same list back for a move into itself.
List<BefHierarchyNode> befMoveNode(List<BefHierarchyNode> nodes, BefHierarchyMove move) {
  final path = _pathTo(nodes, move.id);
  if (path.isEmpty || _pathTo([path.last], move.parent).isNotEmpty) return nodes;
  final node = path.last;
  final owner = path.length > 1 ? path[path.length - 2] : null;
  final old = (owner?.children ?? nodes).indexOf(node);
  // taking it out shifts the ones after it
  final at = owner?.id == move.parent && old < move.index ? move.index - 1 : move.index;
  List<BefHierarchyNode> rebuild(List<BefHierarchyNode> list, String? of) {
    final next = [
      for (final n in list)
        if (n != node)
          n.children.isNotEmpty || n.id == move.parent ? n.withChildren(rebuild(n.children, n.id)) : n,
    ];
    if (of == move.parent) next.insert(at, node);
    return next;
  }

  return rebuild(nodes, null);
}

/// Any parent and child data as a vertical tree: departments, locations, categories, accounts. Lines join each child to
/// its parent, and the way from the top to the selected item is drawn in the accent colour. Numbers add up the tree.
class BefHierarchy extends StatefulWidget {
  const BefHierarchy({
    super.key,
    required this.nodes,
    this.selected,
    this.onSelect,
    this.openLevels = 1,
    this.searchable = false,
    this.searchPlaceholder = 'Search',
    this.valueLabel,
    this.formatValue,
    this.actions,
    this.onMove,
    this.checked,
    this.onCheck,
  });
  final List<BefHierarchyNode> nodes;
  final String? selected;

  /// Called with the node and its path from the top, the node itself last.
  final void Function(BefHierarchyNode node, List<BefHierarchyNode> path)? onSelect;

  /// How many levels start open. The way to [selected] is always open.
  final int openLevels;

  /// Shows a search box with an expand and collapse all button.
  final bool searchable;
  final String searchPlaceholder;

  /// What the values count, for screen readers: "people".
  final String? valueLabel;
  final String Function(num value)? formatValue;

  /// Buttons at the end of a row.
  final List<Widget> Function(BefHierarchyNode node)? actions;

  /// Lets a row be dragged under another parent (after a long press on a phone), or moved with Alt and the arrow keys.
  /// Gets the move and the tree with it applied. Ignore a call to refuse it.
  final void Function(BefHierarchyMove move, List<BefHierarchyNode> nodes)? onMove;

  /// Ids that are ticked. Gives every row a tick box; a ticked parent stands for everything under it.
  final Set<String>? checked;

  /// Gets every ticked id, parents included once all of their children are.
  final ValueChanged<Set<String>>? onCheck;

  @override
  State<BefHierarchy> createState() => _BefHierarchyState();
}

class _Row {
  _Row(this.path, this.guides, this.lit);
  final List<BefHierarchyNode> path;

  /// One per level above: does the line go on below this row, and is it part of the way to the selected node?
  final List<(bool on, bool lit)> guides;
  final bool lit;
  BefHierarchyNode get node => path.last;
}

List<BefHierarchyNode> _pathTo(List<BefHierarchyNode> nodes, String? id) {
  if (id == null) return const [];
  for (final n in nodes) {
    if (n.id == id) return [n];
    final below = _pathTo(n.children, id);
    if (below.isNotEmpty) return [n, ...below];
  }
  return const [];
}

Iterable<String> _branches(List<BefHierarchyNode> nodes, [int levels = 1 << 20]) sync* {
  if (levels <= 0) return;
  for (final n in nodes) {
    if (n.children.isEmpty) continue;
    yield n.id;
    yield* _branches(n.children, levels - 1);
  }
}

/// Keeps matches, everything above them, and everything below a branch that matches.
List<BefHierarchyNode> _prune(List<BefHierarchyNode> nodes, String q) => [
  for (final n in nodes)
    if ('${n.label} ${n.description ?? ''}'.toLowerCase().contains(q))
      n
    else if (_prune(n.children, q) case final kids when kids.isNotEmpty)
      n.withChildren(kids),
];

Iterable<String> _leaves(BefHierarchyNode n) => n.children.isEmpty ? [n.id] : n.children.expand(_leaves);

/// Every ticked leaf: a ticked parent counts for all of its leaves.
Iterable<String> _tickedLeaves(List<BefHierarchyNode> nodes, Set<String> ids) =>
    nodes.expand((n) => ids.contains(n.id) ? _leaves(n) : _tickedLeaves(n.children, ids));

enum _Drop { before, inside, after }

class _BefHierarchyState extends State<BefHierarchy> {
  late Set<String> _open;
  Map<String, num> _totals = {};
  String _q = '';

  @override
  void initState() {
    super.initState();
    _open = {..._branches(widget.nodes, widget.openLevels)};
    _reveal();
    _sum();
  }

  @override
  void didUpdateWidget(BefHierarchy old) {
    super.didUpdateWidget(old);
    if (old.selected != widget.selected) _reveal();
    _sum();
  }

  void _reveal() {
    final way = _pathTo(widget.nodes, widget.selected);
    _open.addAll(way.take(way.isEmpty ? 0 : way.length - 1).map((n) => n.id));
  }

  // Added up once per change of data, not per row or per frame.
  void _sum() {
    final out = <String, num>{};
    num? add(BefHierarchyNode n) {
      num? sum = n.value;
      for (final c in n.children) {
        final v = add(c);
        if (v != null) sum = (sum ?? 0) + v;
      }
      if (sum != null) out[n.id] = sum;
      return sum;
    }

    widget.nodes.forEach(add);
    _totals = out;
  }

  (String over, _Drop where)? _slot;

  void _move(BefHierarchyMove m) {
    final next = befMoveNode(widget.nodes, m);
    if (identical(next, widget.nodes)) return;
    if (m.parent case final parent?) _open.add(parent);
    widget.onMove!(m, next);
  }

  /// Moves that need no drag: one place up or down, into the item above, or out next to the parent.
  Map<String, (LogicalKeyboardKey, BefHierarchyMove)> _steps(BuildContext context, _Row r) {
    final id = r.node.id;
    final owner = r.path.length > 1 ? r.path[r.path.length - 2] : null;
    final grand = r.path.length > 2 ? r.path[r.path.length - 3] : null;
    final list = owner?.children ?? widget.nodes;
    final i = list.indexOf(r.node);
    final rtl = Directionality.of(context) == TextDirection.rtl;
    return {
      if (i > 0) ...{
        'Move up': (LogicalKeyboardKey.arrowUp, (id: id, parent: owner?.id, index: i - 1)),
        'Move into ${list[i - 1].label}': (
          rtl ? LogicalKeyboardKey.arrowLeft : LogicalKeyboardKey.arrowRight,
          (id: id, parent: list[i - 1].id, index: list[i - 1].children.length),
        ),
      },
      if (i < list.length - 1)
        'Move down': (LogicalKeyboardKey.arrowDown, (id: id, parent: owner?.id, index: i + 2)),
      if (owner != null)
        'Move out of ${owner.label}': (
          rtl ? LogicalKeyboardKey.arrowRight : LogicalKeyboardKey.arrowLeft,
          (id: id, parent: grand?.id, index: (grand?.children ?? widget.nodes).indexOf(owner) + 1),
        ),
    };
  }

  _Drop _where(BuildContext row, Offset pointer) {
    final box = row.findRenderObject()! as RenderBox;
    final part = box.globalToLocal(pointer).dy / box.size.height;
    return part < 0.28 ? _Drop.before : (part < 0.72 ? _Drop.inside : _Drop.after);
  }

  void _drop(_Row r, String id, _Drop where) {
    final owner = r.path.length > 1 ? r.path[r.path.length - 2] : null;
    final i = (owner?.children ?? widget.nodes).indexOf(r.node);
    final n = r.node;
    _move(switch (where) {
      _Drop.before => (id: id, parent: owner?.id, index: i),
      _Drop.inside => (id: id, parent: n.id, index: n.children.length),
      _Drop.after when n.children.isNotEmpty && _open.contains(n.id) => (id: id, parent: n.id, index: 0),
      _Drop.after => (id: id, parent: owner?.id, index: i + 1),
    });
  }

  /// true, false, or null for some of them.
  bool? _ticked(BefHierarchyNode n, Set<String> on) {
    final mine = _leaves(n);
    return mine.every(on.contains) ? true : (mine.any(on.contains) ? null : false);
  }

  void _tick(BefHierarchyNode n) {
    final on = _tickedLeaves(widget.nodes, widget.checked!).toSet();
    final mine = _leaves(n); // while searching these are only the ones on screen
    mine.every(on.contains) ? on.removeAll(mine) : on.addAll(mine);
    final out = <String>{};
    bool visit(BefHierarchyNode x) {
      final all = x.children.isEmpty ? on.contains(x.id) : x.children.map(visit).toList().every((v) => v);
      if (all) out.add(x.id);
      return all;
    }

    widget.nodes.forEach(visit);
    widget.onCheck?.call(out);
  }

  void _toggle(String id) => setState(() => _open.contains(id) ? _open.remove(id) : _open.add(id));

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    final shown = _q.isEmpty ? widget.nodes : _prune(widget.nodes, _q);
    // while searching, the branches that lead to a match are open whatever the user had closed
    final open = _q.isEmpty ? _open : _branches(shown).toSet();
    final way = [for (final n in _pathTo(shown, widget.selected)) n.id];
    final rows = <_Row>[];
    void walk(List<BefHierarchyNode> list, List<BefHierarchyNode> path, List<(bool, bool)> guides) {
      final depth = path.length;
      final onWay = depth < way.length && (depth == 0 || path.last.id == way[depth - 1]);
      final target = onWay ? list.indexWhere((n) => n.id == way[depth]) : -1;
      for (final (i, n) in list.indexed) {
        final here = depth == 0 ? guides : [...guides, (i < list.length - 1, i < target)];
        rows.add(_Row([...path, n], here, i == target));
        if (n.children.isNotEmpty && open.contains(n.id)) walk(n.children, rows.last.path, here);
      }
    }

    walk(shown, const [], const []);
    final ticks = widget.checked == null ? null : _tickedLeaves(widget.nodes, widget.checked!).toSet();
    final all = _branches(widget.nodes).toSet();
    final allOpen = _open.containsAll(all);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (widget.searchable) ...[
          Row(
            children: [
              Expanded(
                child: BefInput(
                  placeholder: widget.searchPlaceholder,
                  semanticLabel: widget.searchPlaceholder,
                  leading: BefIcon(BefIcons.search, size: 16, color: c.mutedForeground),
                  onChanged: (v) => setState(() => _q = v.trim().toLowerCase()),
                ),
              ),
              const SizedBox(width: 4),
              BefPressable(
                enabled: _q.isEmpty,
                onPressed: () => setState(() => _open = allOpen ? {} : all),
                builder: (context, s) => Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 12),
                  child: Text(
                    allOpen ? 'Collapse all' : 'Expand all',
                    style: BefText.style(
                      context,
                      size: 13,
                      weight: FontWeight.w500,
                      color: befOpacity(c.mutedForeground, _q.isEmpty ? 1 : 0.5),
                    ),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
        ],
        if (rows.isEmpty && _q.isNotEmpty)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 24),
            child: Text(
              'Nothing matches “$_q”',
              textAlign: TextAlign.center,
              style: BefText.style(context, size: 13, color: c.mutedForeground),
            ),
          ),
        // ponytail: builds every open row; move to a ListView.builder over `rows` if a tree has thousands open
        AnimatedSize(
          duration: befReduceMotion(context) ? Duration.zero : const Duration(milliseconds: 200),
          curve: Curves.easeOut,
          alignment: Alignment.topCenter,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (final r in rows)
                _movable(
                  context,
                  r,
                  _row(
                    context,
                    r,
                    open: open.contains(r.node.id),
                    onWay: way.contains(r.node.id),
                    ticks: ticks,
                  ),
                ),
            ],
          ),
        ),
      ],
    );
  }

  /// Makes a row something to drag, something to drop on, and something the keyboard and screen readers can move.
  Widget _movable(BuildContext context, _Row r, Widget row) {
    final id = r.node.id;
    if (widget.onMove == null || _q.isNotEmpty) return KeyedSubtree(key: ValueKey(id), child: row);
    final c = context.bef;
    final steps = _steps(context, r);
    final touch = switch (Theme.of(context).platform) {
      TargetPlatform.android || TargetPlatform.iOS || TargetPlatform.fuchsia => true,
      _ => false,
    };
    final feedback = Transform.translate(
      offset: const Offset(12, 8),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: BoxDecoration(
          color: c.card,
          borderRadius: BorderRadius.circular(BefRadius.md),
          border: Border.all(color: c.border),
          boxShadow: BefShadow.md,
        ),
        child: Text(r.node.label, style: BefText.style(context, weight: FontWeight.w500)),
      ),
    );
    final faded = Opacity(opacity: 0.4, child: row);
    return Semantics(
      key: ValueKey(id),
      container: true,
      customSemanticsActions: {
        for (final MapEntry(key: label, value: (_, move)) in steps.entries)
          CustomSemanticsAction(label: label): () => _move(move),
      },
      child: CallbackShortcuts(
        bindings: {
          for (final (key, move) in steps.values) SingleActivator(key, alt: true): () => _move(move),
        },
        child: DragTarget<String>(
          onWillAcceptWithDetails: (d) => !r.path.any((n) => n.id == d.data), // not into itself
          onMove: (d) {
            if (r.path.any((n) => n.id == d.data)) return;
            final slot = (id, _where(_rowKeys[id]!.currentContext!, d.offset));
            if (slot != _slot) setState(() => _slot = slot);
          },
          onLeave: (_) => setState(() => _slot = null),
          onAcceptWithDetails: (d) {
            final where = _where(_rowKeys[id]!.currentContext!, d.offset);
            setState(() => _slot = null);
            _drop(r, d.data, where);
          },
          builder: (context, _, _) => KeyedSubtree(
            key: _rowKeys.putIfAbsent(id, GlobalKey.new),
            child: touch
                ? LongPressDraggable<String>(
                    data: id,
                    dragAnchorStrategy: pointerDragAnchorStrategy,
                    feedback: feedback,
                    childWhenDragging: faded,
                    child: row,
                  )
                : Draggable<String>(
                    data: id,
                    dragAnchorStrategy: pointerDragAnchorStrategy,
                    feedback: feedback,
                    childWhenDragging: faded,
                    child: row,
                  ),
          ),
        ),
      ),
    );
  }

  final _rowKeys = <String, GlobalKey>{};

  Widget _row(
    BuildContext context,
    _Row r, {
    required bool open,
    required bool onWay,
    required Set<String>? ticks,
  }) {
    final c = context.bef;
    final n = r.node;
    final branch = n.children.isNotEmpty;
    final selected = n.id == widget.selected;
    final leadsOn = onWay && !selected; // an ancestor of the selected node
    final total = _totals[n.id];
    final line = Color.lerp(c.background, c.mutedForeground, 0.4)!;
    final format = widget.formatValue ?? (num v) => '$v';
    final ticked = ticks == null ? false : _ticked(n, ticks);
    final slot = _slot?.$1 == n.id ? _slot!.$2 : null;
    final edge = BorderSide(color: c.primary, width: 2);
    return Semantics(
      container: true,
      selected: ticks == null ? selected : null,
      checked: ticks == null ? null : ticked == true,
      mixed: ticks == null ? null : ticked == null,
      expanded: branch ? open : null,
      child: CustomPaint(
        painter: _LinesPainter(
          row: r,
          branch: branch,
          open: branch && open,
          leadsOn: leadsOn,
          line: line,
          lit: c.primary,
          rtl: Directionality.of(context) == TextDirection.rtl,
        ),
        child: Row(
          children: [
            SizedBox(width: _indent * r.guides.length),
            GestureDetector(
              behavior: HitTestBehavior.opaque,
              onTap: branch && _q.isEmpty ? () => _toggle(n.id) : null,
              child: SizedBox(
                width: _indent,
                height: 44,
                child: Center(
                  child: branch
                      ? Container(
                          width: 18,
                          height: 18,
                          decoration: BoxDecoration(
                            color: c.background,
                            border: Border.all(color: leadsOn ? c.primary : line),
                            borderRadius: BorderRadius.circular(5),
                          ),
                          child: AnimatedRotation(
                            turns: open ? 0.25 : 0,
                            duration: const Duration(milliseconds: 150),
                            child: BefIcon(
                              BefIcons.chevronRight,
                              size: 12,
                              color: leadsOn ? c.primary : c.mutedForeground,
                            ),
                          ),
                        )
                      : Container(
                          width: 6,
                          height: 6,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: selected ? c.primary : befOpacity(c.mutedForeground, 0.5),
                          ),
                        ),
                ),
              ),
            ),
            Expanded(
              child: BefPressable(
                pressScale: 1,
                onPressed: () {
                  if (ticks != null) return _tick(n);
                  if (widget.onSelect == null) {
                    if (branch && _q.isEmpty) _toggle(n.id);
                    return;
                  }
                  widget.onSelect!(n, r.path);
                  if (branch) setState(() => _open.add(n.id));
                },
                builder: (context, s) => Container(
                  constraints: const BoxConstraints(minHeight: 42),
                  margin: const EdgeInsets.symmetric(vertical: 1),
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  // where a dragged row will land
                  foregroundDecoration: switch (slot) {
                    null => null,
                    _Drop.before => BoxDecoration(border: Border(top: edge)),
                    _Drop.after => BoxDecoration(border: Border(bottom: edge)),
                    _Drop.inside => BoxDecoration(
                      border: Border.fromBorderSide(edge),
                      borderRadius: BorderRadius.circular(BefRadius.md),
                    ),
                  },
                  decoration: BoxDecoration(
                    color: selected
                        ? c.accent
                        : s.contains(WidgetState.hovered) || s.contains(WidgetState.pressed)
                        ? c.secondary
                        : Colors.transparent,
                    borderRadius: BorderRadius.circular(BefRadius.md),
                    border: s.contains(WidgetState.focused) ? Border.all(color: c.ring, width: 2) : null,
                  ),
                  child: Row(
                    children: [
                      if (ticks != null) ...[
                        ExcludeSemantics(
                          child: IgnorePointer(
                            child: BefCheckbox(value: ticked, onChanged: (_) {}),
                          ),
                        ),
                        const SizedBox(width: 10),
                      ],
                      if (n.icon != null) ...[
                        BefIcon(n.icon!, size: 16, color: selected ? c.accentForeground : c.mutedForeground),
                        const SizedBox(width: 10),
                      ],
                      Expanded(
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              n.label,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: BefText.style(
                                context,
                                color: selected ? c.accentForeground : c.foreground,
                                weight: r.path.length == 1
                                    ? FontWeight.w600
                                    : branch
                                    ? FontWeight.w500
                                    : FontWeight.w400,
                              ),
                            ),
                            if (n.description != null)
                              Text(
                                n.description!,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: BefText.style(context, size: 12, color: c.mutedForeground),
                              ),
                          ],
                        ),
                      ),
                      if (n.meta != null) ...[const SizedBox(width: 8), n.meta!],
                      if (total != null) ...[
                        const SizedBox(width: 10),
                        Text(
                          format(total),
                          semanticsLabel: [format(total), ?widget.valueLabel].join(' '),
                          style: BefText.style(
                            context,
                            size: 13,
                            weight: branch ? FontWeight.w500 : FontWeight.w400,
                            color: selected
                                ? c.accentForeground
                                : branch
                                ? c.foreground
                                : c.mutedForeground,
                          ).copyWith(fontFeatures: const [FontFeature.tabularFigures()]),
                        ),
                      ],
                    ],
                  ),
                ),
              ),
            ),
            ...?widget.actions?.call(n),
          ],
        ),
      ),
    );
  }
}

const double _indent = 24;

/// The lines of one row: a trunk per level above, the elbow into this row, and the start of the trunk to its children.
class _LinesPainter extends CustomPainter {
  _LinesPainter({
    required this.row,
    required this.branch,
    required this.open,
    required this.leadsOn,
    required this.line,
    required this.lit,
    required this.rtl,
  });
  final _Row row;
  final bool branch, open, leadsOn, rtl;
  final Color line, lit;

  @override
  void paint(Canvas canvas, Size size) {
    if (rtl) {
      canvas.translate(size.width, 0);
      canvas.scale(-1, 1);
    }
    final quiet = Paint()
      ..style = PaintingStyle.stroke
      ..color = line;
    final bright = Paint()
      ..style = PaintingStyle.stroke
      ..color = lit;
    final mid = size.height / 2;
    const r = 8.0;
    final last = row.guides.length - 1;
    // quiet lines first, so the way to the selected node is never covered
    for (final pass in [false, true]) {
      final paint = pass ? bright : quiet;
      for (final (i, g) in row.guides.indexed) {
        final x = _indent * i + _indent / 2;
        if (g.$1 && g.$2 == pass) canvas.drawLine(Offset(x, 0), Offset(x, size.height), paint);
        if (i == last && row.lit == pass) {
          canvas.drawPath(
            Path()
              ..moveTo(x, 0)
              ..lineTo(x, mid - r)
              ..quadraticBezierTo(x, mid, x + r, mid)
              ..lineTo(x + (branch ? 15 : 20), mid),
            paint,
          );
        }
      }
      if (open && leadsOn == pass) {
        final x = _indent * row.guides.length + _indent / 2;
        canvas.drawLine(Offset(x, mid + 9), Offset(x, size.height), paint);
      }
    }
  }

  // rows are rebuilt with fresh data, and one row's lines are a handful of strokes
  @override
  bool shouldRepaint(_LinesPainter old) => true;
}
