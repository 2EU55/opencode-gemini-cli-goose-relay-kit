import 'dart:convert';
import 'dart:io';

/// Fetches the public aggregate uptime snapshot from jvlangai.com.
/// Read-only, zero credentials, semi-masked summary only.
Future<Map<String, dynamic>> fetchLiveSummary() async {
  final client = HttpClient();
  try {
    final req = await client.getUrl(Uri.parse('https://jvlangai.com/assets/v2/data/alive.json'));
    final res = await req.close();
    if (res.statusCode != 200) {
      throw HttpException('HTTP ${res.statusCode}');
    }
    final raw = await res.transform(utf8.decoder).join();
    final data = jsonDecode(raw) as Map<String, dynamic>;
    final online = (data['s'] as List? ?? []);
    final recentDown = (data['r'] as List? ?? []);
    final warnDown = (data['w'] as List? ?? []);
    return {
      'day': data['day'],
      'totalMonitored': online.length + recentDown.length + warnDown.length,
      'online': online.length,
      'newlyDown': recentDown.length,
      'down3PlusDays': warnDown.length,
      'top5Online': online.take(5).map((e) => {'name': e['n'], 'quotes': e['q'], 'url': 'https://jvlangai.com${e['d']}'}).toList(),
      'verifyUrl': 'https://jvlangai.com/alive?utm_source=dart_pub_dev&utm_campaign=g1030-23',
    };
  } finally {
    client.close();
  }
}
