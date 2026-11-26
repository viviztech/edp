import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/links/external_links.dart';
import '../identity/providers.dart';

class SchemeFinderRepository {
  final Dio dio;
  final String organization;
  SchemeFinderRepository(this.dio, this.organization);

  Future<Map<String, dynamic>> find(Map<String, dynamic> answers) async {
    if (!RegExp(
      r'^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    ).hasMatch(organization)) {
      throw StateError('Public organization unavailable');
    }
    final response = await dio.post<Map<String, dynamic>>(
      '/public/organizations/$organization/knowledge/find-schemes',
      data: answers,
    );
    return response.data!;
  }
}

final schemeFinderRepositoryProvider = Provider<SchemeFinderRepository>(
  (ref) => SchemeFinderRepository(
    ref.watch(authRepositoryProvider).dio,
    const String.fromEnvironment('PUBLIC_ORGANIZATION_ID'),
  ),
);

class SchemeFinderPage extends ConsumerStatefulWidget {
  const SchemeFinderPage({super.key});

  @override
  ConsumerState<SchemeFinderPage> createState() => _SchemeFinderPageState();
}

class _SchemeFinderPageState extends ConsumerState<SchemeFinderPage> {
  static const textFields = [
    'state',
    'sector',
    'business_stage',
    'registration_status',
    'funding_need',
  ];
  static const numberFields = [
    'age',
    'investment',
    'turnover',
    'annual_family_income',
  ];
  final form = GlobalKey<FormState>();
  late final controllers = {
    for (final field in [...textFields, ...numberFields])
      field: TextEditingController(),
  };
  bool loading = false, failed = false, searched = false, truncated = false;
  List<Map<String, dynamic>> results = [];
  String? language;
  int requestGeneration = 0;

  bool get tamil => Localizations.localeOf(context).languageCode == 'ta';
  String label(String en, String ta) => tamil ? ta : en;

  String fieldLabel(String field) => switch (field) {
    'state' => label('State', 'மாநிலம்'),
    'sector' => label('Business sector', 'தொழில் துறை'),
    'business_stage' => label('Business stage', 'தொழிலின் நிலை'),
    'registration_status' => label('Registration status', 'பதிவு நிலை'),
    'funding_need' => label('Funding need', 'நிதித் தேவை'),
    'age' => label('Age', 'வயது'),
    'investment' => label('Investment (₹)', 'முதலீடு (₹)'),
    'turnover' => label('Annual turnover (₹)', 'ஆண்டு விற்றுமுதல் (₹)'),
    'annual_family_income' => label(
      'Annual family income (₹)',
      'ஆண்டு குடும்ப வருமானம் (₹)',
    ),
    'additional_eligibility' => label(
      'Additional eligibility',
      'கூடுதல் தகுதி',
    ),
    _ => field.replaceAll('_', ' '),
  };

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final current = Localizations.localeOf(context).languageCode;
    if (language != null && language != current) {
      requestGeneration++;
      loading = false;
      failed = false;
      searched = false;
      results = [];
    }
    language = current;
  }

  @override
  void dispose() {
    for (final controller in controllers.values) {
      controller.dispose();
    }
    super.dispose();
  }

  String? validateNumber(String field, String? input) {
    final value = (input ?? '').trim();
    if (value.isEmpty) return null;
    final valid = field == 'age'
        ? RegExp(r'^\d{1,3}$').hasMatch(value) && int.parse(value) <= 120
        : RegExp(r'^\d{1,14}(\.\d{1,2})?$').hasMatch(value);
    return valid
        ? null
        : label(
            'Enter a valid non-negative number',
            'சரியான எதிர்மறையற்ற எண்ணை உள்ளிடவும்',
          );
  }

  void answersChanged() {
    if (!loading && !searched && !failed) return;
    requestGeneration++;
    setState(() {
      loading = false;
      failed = false;
      searched = false;
      results = [];
    });
  }

  Future<void> search() async {
    if (loading || !form.currentState!.validate()) return;
    final request = ++requestGeneration;
    final answers = <String, dynamic>{
      'locale': tamil ? 'ta' : 'en',
      for (final field in textFields)
        if (controllers[field]!.text.trim().isNotEmpty)
          field: controllers[field]!.text.trim(),
      for (final field in numberFields)
        if (controllers[field]!.text.trim().isNotEmpty)
          field: field == 'age'
              ? int.parse(controllers[field]!.text.trim())
              : controllers[field]!.text.trim(),
    };
    setState(() {
      loading = true;
      failed = false;
      searched = false;
    });
    try {
      final response = await ref
          .read(schemeFinderRepositoryProvider)
          .find(answers);
      final items = (response['items'] as List)
          .map((item) => Map<String, dynamic>.from(item as Map))
          .toList();
      if (!mounted || request != requestGeneration) return;
      setState(() {
        results = items;
        truncated = response['truncated'] == true;
        searched = true;
      });
    } catch (_) {
      if (mounted && request == requestGeneration)
        setState(() => failed = true);
    } finally {
      if (mounted && request == requestGeneration)
        setState(() => loading = false);
    }
  }

  String outcome(String value) => switch (value) {
    'potential_match' => label('Potential match', 'பொருந்தக்கூடிய திட்டம்'),
    'more_information_needed' => label(
      'More information needed',
      'மேலும் தகவல் தேவை',
    ),
    'not_matched' => label('Not currently matched', 'தற்போது பொருந்தவில்லை'),
    'matched' => label('Matches', 'பொருந்துகிறது'),
    'unknown' => label('Needs review', 'சரிபார்க்க வேண்டும்'),
    _ => value,
  };

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(label('Find schemes', 'திட்டங்களைக் கண்டறியுங்கள்')),
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            Text(
              label(
                'Tell us about your business. All answers are optional. Results are guidance; confirm eligibility with the scheme authority.',
                'உங்கள் தொழில் பற்றிய விவரங்களைத் தரவும். எல்லா பதில்களும் விருப்பமானவை. முடிவுகள் வழிகாட்டுதலுக்கானவை; திட்ட அதிகாரியிடம் தகுதியை உறுதிப்படுத்தவும்.',
              ),
            ),
            const SizedBox(height: 16),
            Form(
              key: form,
              child: Column(
                children: [
                  for (final field in [...textFields, ...numberFields])
                    Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: TextFormField(
                        controller: controllers[field],
                        onChanged: (_) => answersChanged(),
                        maxLength: textFields.contains(field) ? 120 : null,
                        keyboardType: numberFields.contains(field)
                            ? const TextInputType.numberWithOptions(
                                decimal: true,
                              )
                            : TextInputType.text,
                        inputFormatters: numberFields.contains(field)
                            ? [
                                FilteringTextInputFormatter.allow(
                                  RegExp(r'[0-9.]'),
                                ),
                              ]
                            : null,
                        validator: numberFields.contains(field)
                            ? (value) => validateNumber(field, value)
                            : null,
                        decoration: InputDecoration(
                          labelText: fieldLabel(field),
                          border: const OutlineInputBorder(),
                        ),
                      ),
                    ),
                  FilledButton(
                    onPressed: loading ? null : search,
                    child: Text(
                      loading
                          ? label('Searching…', 'தேடுகிறது…')
                          : label('Find schemes', 'திட்டங்களைக் கண்டறி'),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            if (failed)
              Text(
                label(
                  'Unable to find schemes. Please try again.',
                  'திட்டங்களைக் கண்டறிய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
                ),
              ),
            if (searched && results.isEmpty)
              Text(
                label(
                  'No reviewed schemes are available for this search yet.',
                  'இந்தத் தேடலுக்கு மதிப்பாய்வு செய்யப்பட்ட திட்டங்கள் இன்னும் இல்லை.',
                ),
              ),
            if (searched && truncated)
              Text(
                label(
                  'Only the first 500 schemes were checked.',
                  'முதல் 500 திட்டங்கள் மட்டுமே சரிபார்க்கப்பட்டன.',
                ),
              ),
            for (final result in results) buildResult(result),
          ],
        ),
      ),
    );
  }

  Widget buildResult(Map<String, dynamic> result) {
    final item = Map<String, dynamic>.from(result['item'] as Map);
    final rules = Map<String, dynamic>.from(item['scheme_rules'] as Map);
    final reasons = (result['reasons'] as List).cast<Map>();
    return Card(
      child: ExpansionTile(
        title: Text(item['title'] as String),
        subtitle: Text(
          '${outcome(result['status'] as String)} · ${rules['government_level'] == 'central' ? label('Central', 'மத்திய') : label('State', 'மாநில')}',
        ),
        childrenPadding: const EdgeInsets.all(16),
        expandedCrossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(item['description'] as String),
          const SizedBox(height: 8),
          Text('${label('Eligibility', 'தகுதி')}: ${item['eligibility']}'),
          if ((item['benefits'] as String).isNotEmpty)
            Text('${label('Benefits', 'பலன்கள்')}: ${item['benefits']}'),
          Text(
            '${label('How to apply', 'விண்ணப்பிக்கும் முறை')}: ${item['application_process']}',
          ),
          if ((item['documents'] as List).isNotEmpty)
            Text(
              '${label('Documents', 'ஆவணங்கள்')}: ${(item['documents'] as List).join(', ')}',
            ),
          if (item['closes_on'] != null)
            Text('${label('Closes on', 'முடிவு நாள்')}: ${item['closes_on']}'),
          for (final reason in reasons)
            Text(
              '${fieldLabel(reason['field'] as String)}: ${outcome(reason['outcome'] as String)}${(reason['expected'] as String).isEmpty ? '' : ' — ${reason['expected']}'}',
            ),
          Text(
            '${label('Last verified', 'கடைசியாகச் சரிபார்க்கப்பட்டது')}: ${item['last_verified_at']}',
          ),
          TextButton(
            onPressed: () async {
              final opened = await ref
                  .read(externalLinksProvider)
                  .open(item['official_url'] as String);
              if (!opened && context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: Text(
                      label(
                        'Unable to open the official link',
                        'அதிகாரப்பூர்வ இணைப்பைத் திறக்க முடியவில்லை',
                      ),
                    ),
                  ),
                );
              }
            },
            child: Text(
              label('Open official source', 'அதிகாரப்பூர்வ ஆதாரத்தைத் திற'),
            ),
          ),
        ],
      ),
    );
  }
}
