#!/usr/bin/env node
// Pure zero-dependency MIT CLI for OpenCode / Gemini CLI / Block Goose relay URL normalization & troubleshooting.
// Never collects or uploads any API keys.

const args = process.argv.slice(2);
const cmd = args[0] || 'help';

const BOUNDARY_NOTE = 'Official homepage reachability does not guarantee API call success, billing consistency, or fund safety; a single outage does not equal runaway.';
const ALIVE_URL = 'https://jvlangai.com/alive?utm_source=github&utm_campaign=g1030-18';
const CONFIG_URL = 'https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_campaign=g1030-18';

function diagnose(client, code) {
  const map = {
    opencode: {
      error: '404 /v1/v1/chat/completions or /v1/responses not found',
      fix: 'Use @ai-sdk/openai-compatible with a single trailing /v1 (never /v1/chat/completions or duplicate /v1/v1).',
      configTool: CONFIG_URL,
      verify: ALIVE_URL,
      boundaryNote: BOUNDARY_NOTE
    },
    'gemini-cli': {
      error: '400 Invalid model alias or 404 duplicate path on OpenAI/Gemini-compatible relay',
      fix: 'Set an explicit GEMINI_MODEL matching the relay model ID and strip trailing /v1 from GOOGLE_GEMINI_BASE_URL.',
      configTool: CONFIG_URL,
      verify: ALIVE_URL,
      boundaryNote: BOUNDARY_NOTE
    },
    goose: {
      error: '404 empty custom base_url or unsupported reasoning_effort parameter rejected',
      fix: 'Set OPENAI_HOST without /v1 and OPENAI_BASE_PATH=v1/chat/completions; disable unsupported reasoning_effort on non-thinking models.',
      configTool: CONFIG_URL,
      verify: ALIVE_URL,
      boundaryNote: BOUNDARY_NOTE
    }
  };
  return map[client] || { error: 'Unknown client: ' + client, supported: Object.keys(map), code };
}

async function checkAlive() {
  const res = await fetch('https://jvlangai.com/assets/v2/data/alive.json');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const d = await res.json();
  const s = (d.s || []).length;
  const r = (d.r || []).length;
  const w = (d.w || []).length;
  const u = (d.u || []).length;
  console.log(JSON.stringify({
    day: d.day,
    stable: s,
    recentDown: r,
    consecutiveDownAlert: w,
    insufficientEvidence: u,
    totalMonitored: s + r + w + u,
    source: ALIVE_URL,
    boundaryNote: BOUNDARY_NOTE
  }, null, 2));
}

if (cmd === 'diagnose') {
  console.log(JSON.stringify(diagnose(args[1] || 'opencode', args[2] || '404'), null, 2));
} else if (cmd === 'normalize') {
  const url = (args[1] || 'https://example-relay.com/v1/').replace(/\/+$/, '');
  const root = url.replace(/\/v1(?:\/chat\/completions|\/responses)?$/, '');
  console.log(JSON.stringify({
    input: url,
    opencodeBaseURL: root + '/v1',
    geminiCliBaseUrl: root,
    gooseHost: root,
    gooseBasePath: 'v1/chat/completions',
    configTool: CONFIG_URL
  }, null, 2));
} else if (cmd === 'check-alive') {
  checkAlive().catch(e => { console.error(e.message); process.exit(1); });
} else {
  console.log('Usage: node scripts/agent-relay-fixer.mjs <diagnose opencode|gemini-cli|goose [code] | normalize <url> | check-alive>');
}
