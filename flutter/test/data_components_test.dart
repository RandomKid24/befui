import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:befui_flutter/befui/csv_import.dart';
import 'package:befui_flutter/befui/editable_grid.dart';
import 'package:befui_flutter/befui/histogram_range.dart';
import 'package:befui_flutter/befui/qr_code.dart';
import 'package:befui_flutter/befui/seat_map.dart';
import 'package:befui_flutter/befui/shift_roster.dart';

import 'support.dart';

void main() {
  setUpAll(loadInter);

  test('qr code: same first row as the web version, and null when too long', () {
    final m = befQrMatrix('hello')!;
    expect(m.length, 21);
    expect(m[0].take(8), [true, true, true, true, true, true, true, false]);
    expect(befQrMatrix('x' * 200)!.length, 57);
    expect(befQrMatrix('x' * 5000, BefQrLevel.low), isNull);
  });

  test('seats side by side, never across an aisle', () {
    final rows = [BefSeatRow.pattern('A', 'oo.oo', 'z'), BefSeatRow.pattern('B', 'xoooo', 'z')];
    expect(befFindSeats(rows, 3), ['B2', 'B3', 'B4']);
    expect(befFindSeats(rows, 5), isEmpty);
  });

  test('csv and spreadsheet cells', () {
    expect(befParseCsv('\uFEFFa;b\r\n"x; y";"say ""hi"""\r\n\r\n'), [
      ['a', 'b'],
      ['x; y', 'say "hi"'],
    ]);
    expect(befParseTsv('a\t"b\n""c"""\r\n1\t2\r\n'), [
      ['a', 'b\n"c"'],
      ['1', '2'],
    ]);
    const fields = [
      BefImportField(key: 'name', label: 'Full name', aliases: ['employee']),
      BefImportField(key: 'email', label: 'Email', aliases: ['mail id']),
    ];
    expect(befMatchColumns(fields, ['Mail ID', 'Employee', 'Notes']), {'email': 0, 'name': 1});
  });

  test('roster finds short rest and work on leave', () {
    const days = ['Mon', 'Tue', 'Wed'];
    const shifts = [
      BefShift(id: 'day', name: 'Day', start: 7, end: 15, need: 1),
      BefShift(id: 'night', name: 'Night', start: 22, end: 31, need: 1),
    ];
    const asha = BefRosterPerson(id: 'a', name: 'Asha', off: {'Wed'});
    expect(befRosterProblems(asha, days, shifts, {'a:Mon': 'night', 'a:Tue': 'day'}), {
      'Tue': 'Only 0 hours of rest after night',
    });
    expect(befRosterProblems(asha, days, shifts, {'a:Wed': 'day'}), {'Wed': 'On leave this day'});
  });

  testWidgets('seat map explains a taken seat', (tester) async {
    var value = <String>[];
    await tester.pumpWidget(
      framed(
        (_) => BefSeatMap(
          rows: [BefSeatRow.pattern('A', 'oxo', 'z')],
          zones: const [BefSeatZone(id: 'z', name: 'Hall', price: 5)],
          value: value,
          onChanged: (v) => value = v,
        ),
      ),
    );
    await tester.tap(find.bySemanticsLabel(RegExp('seat 2,')));
    await tester.pump(const Duration(milliseconds: 200));
    expect(find.text('Seat A2 is taken.'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel(RegExp('seat 3,')));
    await tester.pump(const Duration(milliseconds: 200));
    expect(value, ['A3']);
  });

  testWidgets('histogram counts what is inside and drags the nearer handle', (tester) async {
    var value = const RangeValues(20, 60);
    await tester.pumpWidget(
      StatefulBuilder(
        builder: (_, set) => framed(
          (_) => BefHistogramRange(
            label: 'Price',
            data: [for (var i = 0; i <= 100; i++) i],
            value: value,
            onChanged: (v) => set(() => value = v),
          ),
        ),
      ),
    );
    expect(find.text('41 of 101 items'), findsOneWidget);
    final box = tester.getRect(find.byType(BefHistogramRange));
    await tester.tapAt(Offset(box.right - 30, box.center.dy));
    await tester.pump();
    expect(value.start, 20);
    expect(value.end, greaterThan(85));
  });

  testWidgets('grid pastes past the last row, marks a bad number and undoes', (tester) async {
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
      SystemChannels.platform,
      (call) async => call.method == 'Clipboard.getData' ? {'text': 'Tape\t1,200\nGlue\tlots'} : null,
    );
    var rows = <Map<String, Object>>[
      {'item': 'Wire', 'qty': 5},
    ];
    await tester.pumpWidget(
      StatefulBuilder(
        builder: (_, set) => framed(
          (_) => BefEditableGrid(
            columns: const [
              BefGridColumn(key: 'item', label: 'Item'),
              BefGridColumn(key: 'qty', label: 'Qty', number: true),
            ],
            rows: rows,
            newRow: () => {'item': '', 'qty': 0},
            onChanged: (v) => set(() => rows = v),
          ),
        ),
      ),
    );
    await tester.tap(find.text('Paste'));
    await tester.pumpAndSettle();
    expect(rows, [
      {'item': 'Tape', 'qty': 1200},
      {'item': 'Glue', 'qty': 'lots'},
    ]);
    expect(find.text('Pasted 4 cells'), findsOneWidget);
    await tester.tap(find.text('Undo'));
    await tester.pumpAndSettle();
    expect(rows, [
      {'item': 'Wire', 'qty': 5},
    ]);
    // the first cell is already picked, so one tap edits it
    await tester.tap(find.text('Wire'));
    await tester.pump();
    await tester.enterText(find.byType(TextField), 'Cable');
    await tester.testTextInput.receiveAction(TextInputAction.next);
    await tester.pumpAndSettle();
    expect(rows.first['item'], 'Cable');
  });

  testWidgets('csv import fixes a row in place and imports only good ones', (tester) async {
    List<Map<String, String>>? got;
    await tester.binding.setSurfaceSize(const Size(390, 1200));
    await tester.pumpWidget(
      framed(
        (_) => BefCsvImport(
          noun: 'people',
          sample: 'Employee,Mail ID\nAsha,asha@a.example\nLata,lata\n,x@a.example',
          fields: const [
            BefImportField(key: 'name', label: 'Full name', required: true, aliases: ['employee']),
            BefImportField(
              key: 'email',
              label: 'Email',
              required: true,
              type: BefImportType.email,
              aliases: ['mail id'],
            ),
          ],
          onImport: (v) => got = v,
        ),
      ),
    );
    await tester.tap(find.text('Try a sample'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Check the people'));
    await tester.pumpAndSettle();
    expect(find.text('1 ready, 2 to fix'), findsOneWidget);
    await tester.enterText(find.byType(EditableText).first, 'lata@a.example');
    await tester.pumpAndSettle();
    await tester.tap(find.text('Import 2 people'));
    await tester.pumpAndSettle();
    expect(got, hasLength(2));
    expect(find.text('1 was left out.'), findsOneWidget);
  });
}
