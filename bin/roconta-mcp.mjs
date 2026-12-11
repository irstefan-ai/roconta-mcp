#!/usr/bin/env node
/**
 * roconta-mcp — Zero-dependency stdio-to-HTTP bridge for the official roConta.ro Remote MCP Server.
 *
 * Usage:
 *   npx -y roconta-mcp
 *
 * Optional environment variables:
 *   ROCONTA_API_KEY  Company API key (rc_live_...) for authenticated company tools.
 *                    Omit to use the 4 free public Romanian 2026 fiscal calculator tools.
 *   ROCONTA_MCP_URL  Override Remote MCP endpoint (default: https://roconta.ro/mcp).
 */

import { realpathSync } from 'node:fs';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

export async function forwardJsonRpcLine(line, options = {}) {
  const trimmed = String(line ?? '').trim();
  if (!trimmed) return null;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    return {
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin.' },
    };
  }

  const mcpUrl = (options.mcpUrl || process.env.ROCONTA_MCP_URL || 'https://roconta.ro/mcp').trim();
  const apiKey = (options.apiKey ?? process.env.ROCONTA_API_KEY ?? '').trim();
  const fetchImpl = options.fetchImpl || fetch;

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'roconta-mcp-bridge/1.0.0',
  };
  if (apiKey) {
    headers['X-RoConta-Api-Key'] = apiKey;
  }

  try {
    const res = await fetchImpl(mcpUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(msg),
    });

    // Notifications return 202 Accepted with empty body
    if (res.status === 202 || res.status === 204) {
      return null;
    }

    const text = await res.text();
    if (!text.trim()) return null;

    return JSON.parse(text);
  } catch (err) {
    if (msg && typeof msg === 'object' && msg.id !== undefined && msg.id !== null) {
      return {
        jsonrpc: '2.0',
        id: msg.id,
        error: {
          code: -32000,
          message: `Failed to reach roConta.ro MCP server (${mcpUrl}): ${err?.message || 'network error'}`,
        },
      };
    }
    return null;
  }
}

export function startStdioBridge(options = {}) {
  const input = options.input || process.stdin;
  const output = options.output || process.stdout;
  const rl = readline.createInterface({
    input,
    crlfDelay: Infinity,
  });

  let queue = Promise.resolve();
  rl.on('line', (line) => {
    queue = queue.then(async () => {
      const reply = await forwardJsonRpcLine(line, options);
      if (reply !== null) {
        output.write(JSON.stringify(reply) + '\n');
      }
    });
  });

  const done = new Promise((resolve) => {
    rl.on('close', () => {
      queue.finally(resolve);
    });
  });

  return { rl, done };
}

function isDirectExecution() {
  if (!process.argv[1]) return false;
  try {
    const entry = realpathSync(process.argv[1]);
    const self = realpathSync(fileURLToPath(import.meta.url));
    return process.platform === 'win32' ? entry.toLowerCase() === self.toLowerCase() : entry === self;
  } catch {
    return false;
  }
}

if (isDirectExecution()) {
  const { done } = startStdioBridge();
  done.then(() => process.exit(0));
}
