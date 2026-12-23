import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'button.dart';
import 'icons.dart';
import 'input.dart';
import 'select.dart';
import 'theme.dart';

enum BefImportType { text, number, email, date }

@immutable
class BefImportField {
  const BefImportField({
    required this.key,
    required this.label,
    this.required = false,
    this.aliases = const [],
    this.type = BefImportType.text,
    this.validate,
  });
  final String key, label;
  final bool required;

  /// Other headings that mean the same, such as "e-mail" or "mail id".
  final List<String> aliases;
  final BefImportType type;

  /// A further rule. Return a message when the value is not allowed.
  final String? Function(String value)? validate;
}

/// CSV text to rows. Finds the separator itself (comma, semicolon or tab) and understands quotes, quoted line breaks and a leading byte-order mark.
List<List<String>> befParseCsv(String text) {
  final src = text.startsWith('\uFEFF') ? text.substring(1) : text;
  final head = src.split('\n').first.replaceAll(RegExp('"[^"]*"'), '');
  final sep = [',', ';', '\t'].reduce((a, b) => head.split(b).length > head.split(a).length ? b : a);
  final rows = <List<String>>[];
  var row = <String>[];
  var cell = StringBuffer();
  var quoted = false;
  void endRow() {
    row.add(cell.toString());
    cell = StringBuffer();
    if (row.any((c) => c.trim().isNotEmpty)) rows.add(row);
    row = [];
  }

  for (var i = 0; i < src.length; i++) {
    final ch = src[i];
    if (quoted) {
      if (ch != '"') {
        cell.write(ch);
      } else if (i + 1 < src.length && src[i + 1] == '"') {
        cell.write('"');
        i++;
      } else {
        quoted = false;
      }
    } else if (ch == '"' && cell.toString().trim().isEmpty) {
      quoted = true;
      cell = StringBuffer();
    } else if (ch == sep) {
      row.add(cell.toString());
      cell = StringBuffer();
    } else if (ch == '\n') {
      endRow();
    } else if (ch != '\r') {
      cell.write(ch);
    }
  }
  endRow();
  return rows;
}

String _plain(String s) => s.toLowerCase().replaceAll(RegExp(r'[^\p{L}\p{N}]', unicode: true), '');

/// Matches each field to a column by its name or an alias, exact first, then one inside the other. A column is used once.
Map<String, int> befMatchColumns(List<BefImportField> fields, List<String> header) {
  final out = <String, int>{};
  for (final exact in [true, false]) {
    for (final f in fields) {
      if (out.containsKey(f.key)) continue;
      final names = [f.label, f.key, ...f.aliases].map(_plain);
      for (final (i, raw) in header.indexed) {
        final h = _plain(raw);
        if (h.isEmpty || out.containsValue(i)) continue;
        if (names.any(
          (n) => exact ? n == h : n.length > 3 && h.length > 3 && (h.contains(n) || n.contains(h)),
        )) {
          out[f.key] = i;
          break;
        }
      }
    }
  }
  return out;
}

String? _problem(BefImportField f, String value) {
  final v = value.trim();
  if (v.isEmpty) return f.required ? '${f.label} is missing' : null;
  return switch (f.type) {
        BefImportType.number when num.tryParse(v.replaceAll(RegExp(r'[,\s]'), '')) == null =>
          '"$v" is not a number',
        BefImportType.email when !RegExp(r'^\S+@\S+\.\S+$').hasMatch(v) => '"$v" is not an email address',
        BefImportType.date when DateTime.tryParse(v) == null => '"$v" is not a date, use 2026-12-31',
        _ => null,
      } ??
      f.validate?.call(v);
}

/// Brings a spreadsheet in, in three steps: paste or choose a file, match its columns to your fields, then fix the rows that are wrong.
/// [onImport] gets clean rows only.
class BefCsvImport extends StatefulWidget {
  const BefCsvImport({
    super.key,
    required this.fields,
    required this.onImport,
    this.noun = 'rows',
    this.onChooseFile,
    this.sample,
  });
  final List<BefImportField> fields;
  final ValueChanged<List<Map<String, String>>> onImport;

  /// What a row is, such as "people".
  final String noun;

  /// Opens your file picker and returns the text of the file. Without it, only pasting is offered, so befui needs no package.
  final Future<String?> Function()? onChooseFile;

  /// Text of a sample file. Adds a "Try a sample" button.
  final String? sample;

  @override
  State<BefCsvImport> createState() => _BefCsvImportState();
}

class _BefCsvImportState extends State<BefCsvImport> {
  int _step = 0;
  String _failed = '';
  List<String> _header = [];
  List<List<String>> _body = [];
  Map<String, int> _map = {};

  /// Cells that were wrong when the check began. They stay on the list while you correct them.
  List<(int, BefImportField)> _listed = [];
  int _done = 0;

  void _load(String? text) {
    if (text == null) return;
    final rows = befParseCsv(text);
    setState(() {
      if (rows.length < 2) {
        _failed = 'There are no rows under the headings. Copy the headings too.';
        return;
      }
      _failed = '';
      _header = rows.first;
      _body = rows.skip(1).toList();
      _map = befMatchColumns(widget.fields, _header);
      _step = 1;
    });
  }

  String _cell(int r, BefImportField f) {
    final at = _map[f.key];
    return at == null || at >= _body[r].length ? '' : _body[r][at];
  }

  bool _bad(int r) => widget.fields.any((f) => _problem(f, _cell(r, f)) != null);

  @override
  Widget build(BuildContext context) {
    final c = context.bef;
    final quiet = BefText.style(context, size: 13, color: c.mutedForeground);
    final noun = widget.noun;
    Widget title(String text, [String? sub]) => Column(
      crossAxisAlignment: _step == 0 ? CrossAxisAlignment.center : CrossAxisAlignment.start,
      children: [
        Semantics(
          header: true,
          child: Text(
            text,
            textAlign: _step == 0 ? TextAlign.center : null,
            style: BefText.style(context, size: 16, weight: FontWeight.w600),
          ),
        ),
        if (sub != null)
          Padding(
            padding: const EdgeInsets.only(top: 2),
            child: Text(sub, textAlign: _step == 0 ? TextAlign.center : null, style: quiet),
          ),
      ],
    );
    Widget actions(BefButton next) => Row(
      mainAxisAlignment: MainAxisAlignment.end,
      children: [
        BefButton(label: 'Back', variant: BefButtonVariant.ghost, onPressed: () => setState(() => _step--)),
        const SizedBox(width: 8),
        next,
      ],
    );

    List<Widget> body() {
      if (_step == 0) {
        return [
          Center(child: BefIcon(BefIcons.fileSpreadsheet, size: 24, color: c.mutedForeground)),
          const SizedBox(height: 12),
          title(
            'Bring in your $noun',
            'Copy the cells in your spreadsheet, headings included, then paste them here.',
          ),
          const SizedBox(height: 16),
          Wrap(
            alignment: WrapAlignment.center,
            spacing: 8,
            runSpacing: 8,
            children: [
              if (widget.onChooseFile != null)
                BefButton(
                  label: 'Choose a file',
                  leading: const BefIcon(BefIcons.upload, size: 16),
                  onPressed: () async => _load(await widget.onChooseFile!()),
                ),
              BefButton(
                label: 'Paste cells',
                leading: const BefIcon(BefIcons.clipboard, size: 16),
                variant: widget.onChooseFile == null ? BefButtonVariant.primary : BefButtonVariant.outline,
                onPressed: () async => _load((await Clipboard.getData(Clipboard.kTextPlain))?.text ?? ''),
              ),
              if (widget.sample != null)
                BefButton(
                  label: 'Try a sample',
                  variant: BefButtonVariant.outline,
                  onPressed: () => _load(widget.sample),
                ),
            ],
          ),
          if (_failed.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 12),
              child: Semantics(
                liveRegion: true,
                child: Text(
                  _failed,
                  textAlign: TextAlign.center,
                  style: BefText.style(context, size: 13, color: c.destructive),
                ),
              ),
            ),
        ];
      }
      if (_step == 1) {
        final missing = widget.fields.where((f) => f.required && _map[f.key] == null);
        return [
          title('Match the columns', '${_body.length} $noun. Check that each field takes the right column.'),
          const SizedBox(height: 12),
          for (final f in widget.fields)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Row(
                    children: [
                      Text(f.label, style: BefText.style(context, weight: FontWeight.w500)),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          _map[f.key] == null
                              ? (f.required ? 'Choose a column' : 'Optional')
                              : 'such as ${[for (var r = 0; r < _body.length; r++) _cell(r, f).trim()].firstWhere((v) => v.isNotEmpty, orElse: () => 'nothing')}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          textAlign: TextAlign.end,
                          style: _map[f.key] == null && f.required
                              ? BefText.style(context, size: 13, color: c.destructive)
                              : quiet,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  BefSelect<int>(
                    value: _map[f.key] ?? -1,
                    options: [
                      const BefSelectOption(value: -1, label: 'Not in this file'),
                      for (final (i, h) in _header.indexed)
                        BefSelectOption(value: i, label: h.trim().isEmpty ? 'Column ${i + 1}' : h.trim()),
                    ],
                    onChanged: (i) => setState(() => i < 0 ? _map.remove(f.key) : _map[f.key] = i),
                  ),
                ],
              ),
            ),
          const SizedBox(height: 12),
          actions(
            BefButton(
              label: 'Check the $noun',
              onPressed: missing.isNotEmpty
                  ? null
                  : () => setState(() {
                      _listed = [
                        for (var r = 0; r < _body.length; r++)
                          for (final f in widget.fields)
                            if (_problem(f, _cell(r, f)) != null) (r, f),
                      ];
                      _step = 2;
                    }),
            ),
          ),
        ];
      }
      final wrong = [for (var r = 0; r < _body.length; r++) _bad(r)].where((x) => x).length;
      final good = _body.length - wrong;
      if (_step == 2) {
        return [
          title(
            wrong > 0 ? '$good ready, $wrong to fix' : 'All $good $noun are ready',
            wrong > 0 ? 'Correct them here, or go on and they are left out.' : null,
          ),
          const SizedBox(height: 8),
          for (final (r, f) in _listed.take(
            50,
          )) // ponytail: the first 50; page the list if files that broken turn out to be common
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Row(
                    children: [
                      Text('Row ${r + 2}, ${f.label.toLowerCase()}', style: quiet),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          _problem(f, _cell(r, f)) ?? 'Fixed',
                          textAlign: TextAlign.end,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: BefText.style(
                            context,
                            size: 13,
                            color: _problem(f, _cell(r, f)) == null ? c.success : c.destructive,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  BefInput(
                    key: ValueKey('$r ${f.key}'),
                    initialValue: _cell(r, f),
                    enabled: _map[f.key] != null,
                    invalid: _problem(f, _cell(r, f)) != null,
                    semanticLabel: '${f.label}, row ${r + 2}',
                    onChanged: (v) => setState(() {
                      final at = _map[f.key]!;
                      _body[r] = [
                        for (var i = 0; i < _header.length; i++)
                          i == at ? v : (i < _body[r].length ? _body[r][i] : ''),
                      ];
                    }),
                  ),
                ],
              ),
            ),
          const SizedBox(height: 12),
          actions(
            BefButton(
              label: 'Import $good $noun',
              onPressed: good == 0
                  ? null
                  : () {
                      widget.onImport([
                        for (var r = 0; r < _body.length; r++)
                          if (!_bad(r)) {for (final f in widget.fields) f.key: _cell(r, f).trim()},
                      ]);
                      setState(() {
                        _done = good;
                        _step = 3;
                      });
                    },
            ),
          ),
        ];
      }
      final left = _body.length - _done;
      return [
        title('$_done $noun imported', left > 0 ? '$left ${left == 1 ? 'was' : 'were'} left out.' : null),
        const SizedBox(height: 16),
        BefButton(
          label: 'Import another file',
          variant: BefButtonVariant.outline,
          onPressed: () => setState(() => _step = 0),
        ),
      ];
    }

    return Container(
      decoration: BoxDecoration(
        color: c.card,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: c.border),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: c.border)),
            ),
            child: Row(
              children: [
                for (final (i, s) in ['Choose', 'Match', 'Check'].indexed)
                  Semantics(
                    selected: _step == i,
                    child: Container(
                      margin: const EdgeInsetsDirectional.only(end: 20),
                      padding: const EdgeInsets.symmetric(vertical: 12),
                      decoration: BoxDecoration(
                        border: Border(
                          bottom: BorderSide(color: _step == i ? c.primary : Colors.transparent, width: 2),
                        ),
                      ),
                      child: Row(
                        children: [
                          if (_step > i) ...[
                            BefIcon(BefIcons.check, size: 14, color: c.success, semanticLabel: 'Done'),
                            const SizedBox(width: 6),
                          ],
                          Text(
                            s,
                            style: BefText.style(
                              context,
                              size: 13,
                              weight: _step == i ? FontWeight.w500 : FontWeight.w400,
                              color: _step == i ? c.foreground : c.mutedForeground,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: _step == 3 ? CrossAxisAlignment.start : CrossAxisAlignment.stretch,
              children: body(),
            ),
          ),
        ],
      ),
    );
  }
}
