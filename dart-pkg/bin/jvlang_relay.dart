import 'dart:convert';
import 'package:jvlang_relay/jvlang_relay.dart';

Future<void> main(List<String> args) async {
  final summary = await fetchLiveSummary();
  print(const JsonEncoder.withIndent('  ').convert(summary));
}
