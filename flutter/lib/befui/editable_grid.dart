import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'button.dart';
import 'icons.dart';
import 'theme.dart';

@immutable
class BefGridColumn {
  const BefGridColumn({
    required this.key,
    required this.label,
    this.number = false,
    this.width = 120,
    this.readOnly = false,
    this.format,
    this.validate,
  });
  final String key, label;

  /// Aligns to the end, accepts "1,200" and refuses text.
  final bool number;
  final double width;
  final bool readOnly;
  final String Function(Object value)? format;

  /// Returns a message when the value is not allowed. The value is kept and marked, so nothing typed is lost.
  final String? Function(Object value)? validate;
}

/// Copied spreadsheet cells to rows of text. Quoted cells may hold tabs, line breaks and doubled quotes.
List<List<String>> befParseTsv(String text) {
  final rows = <List<String>>[[]];
  final cell = StringBuffer();
  var quoted = false;
  void end() {
    rows.last.add(cell.toString());
    cell.clear();
  }

  for (var i = 0; i < text.length; i++) {
    final ch = text[i];
    if (quoted) {
      if (ch != '"') {
        cell.write(ch);
      } else if (i + 1 < text.length && text[i + 1] == '"') {
        cell.write('"');
        i++;
      } else {
        quoted = false;
      }
    } else if (ch == '"' && cell.isEmpty) {
      quoted = true;
    } else if (ch == '\t') {
      end();
    } else if (ch == '\n') {
      end();
      rows.add([]);
    } else if (ch != '\r') {
      cell.write(ch);
    }
  }
  if (cell.isNotEmpty || rows.last.isNotEmpty) {
    end();
  } else {
    rows.removeLast();
  }
  return rows;
}

/// A table you type into: tap a cell to pick it, tap again to edit, paste a block copied from a spreadsheet, and undo.
/// Bad values stay in place with a message, so a paste never silently drops data.
class BefEditableGrid extends StatefulWidget {
  const BefEditableGrid({
    super.key,
    required this.columns,
    required this.rows,
    required this.onChanged,
    this.newRow,
  });
  final List<BefGridColumn> columns;

  /// Each row maps a column key to a [String] or a [num].
  final List<Map<String, Object>> rows;
  final ValueChanged<List<Map<String, Object>>> onChanged;

  /// Makes a blank row. With it, "Add row" appears and a paste may run past the last row.
  final Map<String, Object> Function()? newRow;

  @override
  State<BefEditableGrid> createState() => _BefEditableGridState();
}

class _BefEditableGridState extends State<BefEditableGrid> {
  int _r = 0, _c = 0;
  TextEditingController? _text; // while a cell is being edited
  final _past = <List<Map<String, Object>>>[];
  String _said = '';

  @override
  void dispose() {
    _text?.dispose();
    super.dispose();
  }

  void _commit(List<Map<String, Object>> next) {
    _past.add(widget.rows);
    if (_past.length > 100) _past.removeAt(0);
    widget.onChanged(next);
  }

  /// Text to a value of the column. Text in a number column stays text, and [_error] marks it.
  Object _read(BefGridColumn col, String text) {
    final t = text.trim();
    return col.number && t.isNotEmpty ? num.tryParse(t.replaceAll(RegExp(r'[,\s₹$€£%]'), '')) ?? t : t;
  }

  String? _error(BefGridColumn col, Map<String, Object> row) {
    final v = row[col.key] ?? '';
    if (col.number && v is String && v.isNotEmpty) return '"$v" is not a number';
    return col.validate?.call(v);
  }

  void _pick(int r, int c) {
    _save();
    final again = r == _r && c == _c;
    setState(() {
      _r = r;
      _c = c;
      _said = '';
      if (again && !widget.columns[c].readOnly) {
        final v = '${widget.rows[r][widget.columns[c].key] ?? ''}';
        _text = TextEditingController(text: v)
          ..selection = TextSelection(baseOffset: 0, extentOffset: v.length);
      }
    });
  }

  void _save({bool down = false}) {
    final t = _text;
    if (t == null) return;
    final col = widget.columns[_c];
    final v = _read(col, t.text);
    _text = null;
    WidgetsBinding.instance.addPostFrameCallback((_) => t.dispose());
    if (v != (widget.rows[_r][col.key] ?? '')) {
      _commit([
        for (final (i, row) in widget.rows.indexed) i == _r ? {...row, col.key: v} : row,
      ]);
    }
    setState(() {
      if (down && _r < widget.rows.length - 1) _r++;
    });
  }

  Future<void> _paste() async {
    _save();
    final block = befParseTsv((await Clipboard.getData(Clipboard.kTextPlain))?.text ?? '');
    if (!mounted) return;
    if (block.isEmpty) return setState(() => _said = 'Nothing to paste. Copy cells in a spreadsheet first.');
    final next = [
      for (final row in widget.rows) {...row},
    ];
    while (widget.newRow != null && next.length < _r + block.length) {
      next.add(widget.newRow!());
    }
    var cells = 0, lost = 0;
    for (final (i, line) in block.indexed) {
      for (final (j, text) in line.indexed) {
        final col = _c + j < widget.columns.length ? widget.columns[_c + j] : null;
        if (_r + i >= next.length || col == null || col.readOnly) {
          lost++;
        } else {
          next[_r + i][col.key] = _read(col, text);
          cells++;
        }
      }
    }
    _commit(next);
    setState(() => _said = 'Pasted $cells cells${lost > 0 ? '. $lost did not fit' : ''}');
  }

  Widget _cell(int r, int i) {
    final c = context.bef;
    final col = widget.columns[i];
    final row = widget.rows[r];
    final v = row[col.key] ?? '';
    final bad = _error(col, row);
    final on = r == _r && i == _c;
    final align = col.number ? TextAlign.end : TextAlign.start;
    final style = BefText.style(context, color: col.readOnly ? c.mutedForeground : c.foreground);
    final shown = v == '' || (col.number && v is String) ? '$v' : col.format?.call(v) ?? '$v';
    return Semantics(
      button: true,
      selected: on,
      label: '${col.label}, row ${r + 1}, ${shown.isEmpty ? 'empty' : shown}${bad == null ? '' : '. $bad'}',
      excludeSemantics: !(on && _text != null),
      onTap: () => _pick(r, i),
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: () => _pick(r, i),
        child: Container(
          width: col.width,
          height: 44,
          padding: const EdgeInsets.symmetric(horizontal: 10),
          alignment: col.number ? AlignmentDirectional.centerEnd : AlignmentDirectional.centerStart,
          decoration: BoxDecoration(
            color: bad == null ? null : c.destructive.withValues(alpha: 0.1),
            border: BorderDirectional(
              bottom: BorderSide(color: c.border),
              start: BorderSide(color: c.border),
            ),
          ),
          foregroundDecoration: on ? BoxDecoration(border: Border.all(color: c.primary, width: 2)) : null,
          child: on && _text != null
              ? TextField(
                  controller: _text,
                  autofocus: true,
                  textAlign: align,
                  style: style,
                  cursorColor: c.primary,
                  decoration: const InputDecoration.collapsed(hintText: null),
                  keyboardType: col.number
                      ? const TextInputType.numberWithOptions(decimal: true, signed: true)
                      : null,
                  textInputAction: TextInputAction.next,
                  onSubmitted: (_) => _save(down: true),
                  onTapOutside: (_) => _save(),
                )
              : Row(
                  children: [
                    if (bad != null) ...[
                      BefIcon(BefIcons.alertCircle, size: 14, color: c.destructive),
                      const SizedBox(width: 6),
                    ],
                    Expanded(
                      child: Text(
                        shown,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        textAlign: align,
                        style: style,
                      ),
                    ),
                  ],
                ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    final quiet = BefText.style(context, size: 12, color: c.mutedForeground);
    final bad = widget.rows.fold(
      0,
      (n, row) => n + widget.columns.where((col) => _error(col, row) != null).length,
    );
    final here = _r < widget.rows.length ? _error(widget.columns[_c], widget.rows[_r]) : null;
    BoxDecoration head(bool left) => BoxDecoration(
      color: c.muted,
      border: BorderDirectional(
        bottom: BorderSide(color: c.border),
        start: left ? BorderSide(color: c.border) : BorderSide.none,
      ),
    );
    return Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(color: c.card, borderRadius: BorderRadius.circular(8)),
      foregroundDecoration: BoxDecoration(
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: c.border),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // row numbers stay in place while the columns scroll
              ExcludeSemantics(
                child: Column(
                  children: [
                    Container(width: 32, height: 36, decoration: head(false)),
                    for (var r = 0; r < widget.rows.length; r++)
                      Container(
                        width: 32,
                        height: 44,
                        alignment: Alignment.center,
                        decoration: head(false),
                        child: Text('${r + 1}', style: quiet),
                      ),
                  ],
                ),
              ),
              Expanded(
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Column(
                    children: [
                      Row(
                        children: [
                          for (final col in widget.columns)
                            Container(
                              width: col.width,
                              height: 36,
                              padding: const EdgeInsets.symmetric(horizontal: 10),
                              alignment: col.number
                                  ? AlignmentDirectional.centerEnd
                                  : AlignmentDirectional.centerStart,
                              decoration: head(true),
                              child: Text(
                                col.label,
                                style: BefText.style(
                                  context,
                                  size: 12,
                                  weight: FontWeight.w500,
                                  color: c.mutedForeground,
                                ),
                              ),
                            ),
                        ],
                      ),
                      for (var r = 0; r < widget.rows.length; r++)
                        Row(children: [for (var i = 0; i < widget.columns.length; i++) _cell(r, i)]),
                    ],
                  ),
                ),
              ),
            ],
          ),
          Container(
            color: c.muted,
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 6),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
                  child: Semantics(
                    liveRegion: true,
                    child: Text(
                      here ??
                          (_said.isNotEmpty
                              ? _said
                              : bad > 0
                              ? '$bad ${bad == 1 ? 'cell needs' : 'cells need'} a look'
                              : '${widget.rows.length} rows'),
                      style: here == null ? quiet : BefText.style(context, size: 12, color: c.destructive),
                    ),
                  ),
                ),
                Wrap(
                  spacing: 4,
                  children: [
                    if (widget.newRow != null)
                      BefButton(
                        label: 'Add row',
                        size: BefButtonSize.sm,
                        variant: BefButtonVariant.ghost,
                        leading: const BefIcon(BefIcons.plus, size: 16),
                        onPressed: () {
                          _save();
                          _commit([...widget.rows, widget.newRow!()]);
                          setState(() {
                            _r = widget.rows.length;
                            _c = 0;
                          });
                        },
                      ),
                    BefButton(
                      label: 'Paste',
                      size: BefButtonSize.sm,
                      variant: BefButtonVariant.ghost,
                      leading: const BefIcon(BefIcons.clipboard, size: 16),
                      onPressed: _paste,
                    ),
                    BefButton(
                      label: 'Undo',
                      size: BefButtonSize.sm,
                      variant: BefButtonVariant.ghost,
                      leading: const BefIcon(BefIcons.undo, size: 16),
                      onPressed: _past.isEmpty
                          ? null
                          : () => setState(() {
                              final prev = _past.removeLast();
                              _r = _r.clamp(0, prev.length - 1);
                              _said = 'Undone';
                              widget.onChanged(prev);
                            }),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
