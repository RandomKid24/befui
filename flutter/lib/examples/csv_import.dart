import 'package:flutter/material.dart';

import '../befui/csv_import.dart';

Widget example(BuildContext context) => BefCsvImport(
  noun: 'people',
  sample: _sample,
  fields: const [
    BefImportField(key: 'name', label: 'Full name', required: true, aliases: ['employee', 'name']),
    BefImportField(
      key: 'email',
      label: 'Email',
      required: true,
      type: BefImportType.email,
      aliases: ['mail id', 'e-mail'],
    ),
    BefImportField(key: 'team', label: 'Team', aliases: ['department', 'dept']),
    BefImportField(
      key: 'start',
      label: 'Start date',
      required: true,
      type: BefImportType.date,
      aliases: ['date of joining', 'joined'],
    ),
  ],
  onImport: (rows) => debugPrint('${rows.length} people added'),
);

const _sample = '''Employee,Mail ID,Dept,Date of joining
Asha Verma,asha@northwind.example,Design,2026-01-12
"Menon, Ravi",ravi@northwind.example,Support,2026-02-02
Lata Joshi,lata.northwind.example,Finance,2026-02-16
Joel Mathew,joel@northwind.example,Design,soon
Zoya Khan,zoya@northwind.example,,2026-03-09''';
