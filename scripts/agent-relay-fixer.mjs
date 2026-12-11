#!/usr/bin/env node
const args = process.argv.slice(2);
const cmd = args[0] || 'help';

function diagnose(client, code) {
  const map = {
    opencode: {
      error: '404 /v1/v1/chat/completions or /v1/responses not found',
      fix: 'Use @ai-sdk/openai-compatible with single trailing /v1 (never /v1/chat/completions).',
      verify: 'https://jvlangai.com/alive?utm_source=cli_opencode_fixer&utm_campaign=g1030-23'
    },
    'gemini-cli': {
      error: '400 Invalid model alias auto-gemini-3 on New-API relay',
      fix: 'Set explicit GEMINI_MODEL=gemini-2.5-pro (or exact relay model id) and strip trailing /v1 from GOOGLE_GEMINI_BASE_URL.',
      verify: 'https://jvlangai.com/alive?utm_source=cli_gemini_fixer&utm_campaign=g1030-23'
    },
    goose: {
      error: '404 empty custom base_url or [1210] thinking parameter rejected',
      fix: 'Set OPENAI_HOST without /v1 and OPENAI_BASE_PATH=v1/chat/completions; disable unsupported reasoning_effort on non-thinking models.',
      verify: 'https://jvlangai.com/alive?utm_source=cli_goose_fixer&utm_campaign=g1030-23'
    }
  };
  return map[client] || { error: 'Unknown client: ' + client, supported: Object.keys(map), code };
}

if (cmd === 'diagnose') {
  console.log(JSON.stringify(diagnose(args[1] || 'opencode', args[2] || '404'), null, 2));
} else if (cmd === 'normalize') {
  const url = (args[1] || 'https://example-relay.com/v1/').replace(/\/+$/, '');
  console.log(JSON.stringify({
    opencodeBaseURL: url.endsWith('/v1') ? url : url + '/v1',
    geminiCliBaseUrl: url.replace(/\/v1$/, ''),
    gooseHost: url.replace(/\/v1$/, ''),
    gooseBasePath: 'v1/chat/completions'
  }, null, 2));
} else {
  console.log('Usage: node scripts/agent-relay-fixer.mjs <diagnose opencode|gemini-cli|goose [code] | normalize <url>>');
}
