import 'dart:async';

import 'package:dio/dio.dart';
import 'package:edp_mobile/features/schemes/scheme_finder_page.dart';
import 'package:edp_mobile/l10n/app_localizations.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

class FakeFinder extends SchemeFinderRepository {
  Map<String, dynamic>? answers;
  FakeFinder() : super(Dio(), '11111111-1111-1111-1111-111111111111');

  @override
  Future<Map<String, dynamic>> find(Map<String, dynamic> values) async {
    answers = values;
    return {
      'truncated': false,
      'items': [
        {
          'status': 'more_information_needed',
          'reasons': [
            {'field': 'age', 'outcome': 'unknown', 'expected': '18 – 55'},
          ],
          'item': {
            'title': 'Example scheme',
            'description': 'Description',
            'eligibility': 'Conditions apply',
            'benefits': '',
            'application_process': 'Apply with the authority',
            'documents': [],
            'last_verified_at': '2026-01-01',
            'official_url': 'https://example.gov.in',
            'scheme_rules': {'government_level': 'state'},
          },
        },
      ],
    };
  }
}

class DeferredFinder extends SchemeFinderRepository {
  final pending = Completer<Map<String, dynamic>>();
  DeferredFinder() : super(Dio(), '11111111-1111-1111-1111-111111111111');

  @override
  Future<Map<String, dynamic>> find(Map<String, dynamic> values) =>
      pending.future;
}

void main() {
  testWidgets('optional answers are sent and unknown criteria are explained', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(1000, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final repository = FakeFinder();
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          schemeFinderRepositoryProvider.overrideWithValue(repository),
        ],
        child: const MaterialApp(
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: SchemeFinderPage(),
        ),
      ),
    );
    await tester.enterText(
      find.widgetWithText(TextFormField, 'State'),
      'Tamil Nadu',
    );
    await tester.ensureVisible(
      find.widgetWithText(FilledButton, 'Find schemes'),
    );
    await tester.tap(find.widgetWithText(FilledButton, 'Find schemes'));
    await tester.pumpAndSettle();
    expect(repository.answers, {'locale': 'en', 'state': 'Tamil Nadu'});
    await tester.ensureVisible(find.text('Example scheme'));
    await tester.tap(find.text('Example scheme'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Age: Needs review — 18 – 55'), findsOneWidget);
    expect(find.textContaining('More information needed'), findsOneWidget);
    await tester.enterText(
      find.widgetWithText(TextFormField, 'State'),
      'Kerala',
    );
    await tester.pump();
    expect(find.text('Example scheme'), findsNothing);
  });

  testWidgets('an answer change discards a pending result', (tester) async {
    tester.view.physicalSize = const Size(1000, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final repository = DeferredFinder();
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          schemeFinderRepositoryProvider.overrideWithValue(repository),
        ],
        child: const MaterialApp(
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: SchemeFinderPage(),
        ),
      ),
    );
    await tester.tap(find.widgetWithText(FilledButton, 'Find schemes'));
    await tester.pump();
    await tester.enterText(
      find.widgetWithText(TextFormField, 'State'),
      'Kerala',
    );
    repository.pending.complete(await FakeFinder().find({'locale': 'en'}));
    await tester.pumpAndSettle();
    expect(find.text('Example scheme'), findsNothing);
  });

  test('missing public organization is rejected before a request', () async {
    final repository = SchemeFinderRepository(Dio(), '');
    await expectLater(repository.find({'locale': 'en'}), throwsStateError);
  });
}
