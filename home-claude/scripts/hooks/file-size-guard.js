#!/usr/bin/env node
/**
 * PreToolUse Hook: File Size Guard
 *
 * Blocks Write operations that would create or overwrite files exceeding
 * 800 lines, enforcing the "many small files" principle from ECC rules.
 *
 * Exit codes:
 *   0 = allow (file within limits or not a Write operation)
 *   2 = block (file exceeds 800 lines)
 *
 * Configure in settings.json:
 *   "PreToolUse": [{
 *     "matcher": "Write",
 *     "hooks": [{ "type": "command", "command": "node ~/.claude/scripts/hooks/file-size-guard.js" }]
 *   }]
 */

'use strict';

const MAX_STDIN = 1024 * 1024;
const MAX_LINES = 800;
let raw = '';

/**
 * Exportable run() for in-process execution.
 */
function run(inputOrRaw, _options = {}) {
  let input;
  try {
    input = typeof inputOrRaw === 'string'
      ? (inputOrRaw.trim() ? JSON.parse(inputOrRaw) : {})
      : (inputOrRaw || {});
  } catch {
    return { exitCode: 0 };
  }

  const content = input?.tool_input?.content || '';
  const filePath = input?.tool_input?.file_path || '';

  if (!content || !filePath) {
    return { exitCode: 0 };
  }

  const lines = content.split('\n').length;

  if (lines > MAX_LINES) {
    return {
      exitCode: 2,
      stderr: [
        `BLOCKED: File size guard — ${filePath} would have ${lines} lines (max ${MAX_LINES}).`,
        `Split into smaller modules: target 200-400 lines typical, ${MAX_LINES} max.`,
        'Organize by feature/domain, extract shared utilities into dedicated modules.',
      ].join('\n'),
    };
  }

  // Warn when approaching the limit
  if (lines > MAX_LINES * 0.75) {
    process.stderr.write(
      `[Hook] WARNING: ${filePath} has ${lines} lines (approaching ${MAX_LINES} max). ` +
      'Consider splitting into smaller modules.\n'
    );
  }

  return { exitCode: 0 };
}

module.exports = { run, MAX_LINES };

// Stdin fallback for spawnSync execution
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => {
  if (raw.length < MAX_STDIN) {
    const remaining = MAX_STDIN - raw.length;
    raw += chunk.substring(0, remaining);
  }
});

process.stdin.on('end', () => {
  const result = run(raw);

  if (result.stderr) {
    process.stderr.write(result.stderr + '\n');
  }

  if (result.exitCode === 2) {
    process.exit(2);
  }

  process.stdout.write(raw);
});
