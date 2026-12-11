// Zero-dependency Deno / JSR module for OpenCode, Gemini CLI & Block Goose relay endpoint normalization
export function normalizeBaseUrl(rawUrl: string, client: 'opencode' | 'gemini-cli' | 'goose'): string {
  const clean = rawUrl.trim().replace(/\/+$/, '');
  if (client === 'opencode') return clean.endsWith('/v1') ? clean : clean + '/v1';
  if (client === 'gemini-cli') return clean.replace(/\/v1$/, '');
  return clean.endsWith('/v1') ? clean : clean + '/v1';
}

export const VERIFY_LIVE_URL = 'https://jvlangai.com/alive?utm_source=jsr_agent_fixer&utm_campaign=g1030-23';
