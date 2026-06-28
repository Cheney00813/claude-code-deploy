#!/usr/bin/env node
/**
 * PreToolUse Hook: Dangerous Command Guard
 *
 * Blocks high-risk shell commands before execution. Replaces the previous
 * Python one-liner with a maintainable, testable Node.js implementation.
 *
 * Exit codes:
 *   0 = allow (safe command or non-Bash tool use)
 *   2 = block (dangerous pattern detected)
 *
 * Configure in settings.json PreToolUse matcher "Bash".
 */

'use strict';

const MAX_STDIN = 1024 * 1024;
let raw = '';

// ── Blocked patterns ────────────────────────────────────────────
// Each entry is a regex tested against the full command string.
// Keep patterns as specific as possible to avoid false positives.

const BLOCKED_PATTERNS = [
  // Destructive filesystem operations targeting root or home
  { pattern: /\brm\s+-rf\s+(\/|~|\.\.?\.?\/(\*|\s*$))/i, reason: 'Recursive force delete on root/home' },
  { pattern: /\brm\s+-rf\s+\/\*/i, reason: 'Wildcard delete from root' },
  { pattern: /\brm\s+-rf\s+\$\w+/i, reason: 'Recursive force delete on env var path' },

  // Disk destruction
  { pattern: /\bdd\s+if=/i, reason: 'Raw disk write (dd)' },
  { pattern: /\bmkfs\./i, reason: 'Filesystem creation (mkfs)' },

  // Fork bombs
  { pattern: /:\(\)\s*\{/, reason: 'Fork bomb pattern' },

  // Permission escalation
  { pattern: /\bchmod\s+(-R\s+)?777\b/i, reason: 'World-writable permission (777)' },
  { pattern: /\bchmod\s+-R\s+(\/|~|\/\*)/i, reason: 'Recursive chmod on root/home' },

  // System shutdown
  { pattern: /\b(shutdown|reboot|halt|poweroff)\b/i, reason: 'System shutdown/reboot' },

  // Curl/wget piping to shell
  { pattern: /\b(curl|wget)\s+.*\|\s*(ba)?sh\b/i, reason: 'Curl/wget piped to shell' },
  { pattern: /\b(curl|wget)\s+.*\|\s*(sudo\s+)?(ba)?sh\b/i, reason: 'Curl/wget piped to privileged shell' },
  { pattern: /\bwget\s+.*-O\s*-\s*\|\s*(ba)?sh\b/i, reason: 'wget stdout piped to shell' },

  // Sensitive file reading
  { pattern: /\bcat\s+\/etc\/(passwd|shadow)\b/i, reason: 'Reading sensitive system files' },
  { pattern: /\bcat\s+.*\.env\b/i, reason: 'Reading .env files' },

  // Git force push to main/master
  { pattern: /\bgit\s+push\s+(-f|--force)\b.*\b(main|master)\b/i, reason: 'Force push to main/master' },
  { pattern: /\bgit\s+push\s+(-f|--force)\b/i, reason: 'Force push (without branch guard)' },

  // Dangerous npm/npx patterns
  { pattern: /\bnpm\s+unpublish\b/i, reason: 'npm unpublish' },
  { pattern: /\bnpm\s+deprecate\b/i, reason: 'npm deprecate' },

  // Database destruction
  { pattern: /\bDROP\s+(TABLE|DATABASE)\b/i, reason: 'SQL DROP without confirmation' },

  // Docker destruction
  { pattern: /\bdocker\s+system\s+prune\b/i, reason: 'Docker system prune' },
  { pattern: /\bdocker\s+rm\s+-f\s+.*\b(container)\b/i, reason: 'Docker force remove' },
];

/**
 * Check a command string against all blocked patterns.
 */
function checkCommand(command) {
  if (!command || typeof command !== 'string') {
    return { blocked: false };
  }

  // Normalize: collapse whitespace
  const normalized = command.replace(/\s+/g, ' ').trim();

  for (const { pattern, reason } of BLOCKED_PATTERNS) {
    if (pattern.test(normalized)) {
      return {
        blocked: true,
        reason: `Dangerous command blocked: ${reason}\nCommand: ${normalized.substring(0, 200)}`,
      };
    }
  }

  return { blocked: false };
}

/**
 * Extract the command string from hook input (JSON or plain text).
 */
function extractCommand(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed.startsWith('{')) return trimmed;

  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed !== 'object' || parsed === null) return trimmed;

    // Claude Code format: { tool_input: { command: "..." } }
    const cmd = parsed.tool_input?.command;
    if (typeof cmd === 'string') return cmd;

    return trimmed;
  } catch {
    return trimmed;
  }
}

/**
 * Exportable run() for in-process execution.
 */
function run(rawInput) {
  const command = extractCommand(rawInput);
  const result = checkCommand(command);

  if (result.blocked) {
    return {
      exitCode: 2,
      stderr: result.reason,
    };
  }

  return { exitCode: 0 };
}

module.exports = { run, checkCommand, extractCommand, BLOCKED_PATTERNS };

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
