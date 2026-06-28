#!/usr/bin/env node
/**
 * Harness Audit — Deterministic Repository Scoring Engine
 *
 * Audits the Claude Code harness configuration and returns a prioritized
 * scorecard across 8-12 fixed categories (0-10 normalized each).
 *
 * Rubric version: 2026-05-19
 *
 * Usage:
 *   node scripts/harness-audit.js [scope] [--format text|json] [--root path]
 *
 * Scope: repo (default), hooks, skills, commands, agents
 */

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');

// ── CLI Argument Parsing ──────────────────────────────────────────

function parseArgs(argv) {
  const args = { scope: 'repo', format: 'text', root: process.cwd() };
  const positional = [];

  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--format' && i + 1 < argv.length) {
      args.format = argv[++i];
    } else if (arg === '--root' && i + 1 < argv.length) {
      args.root = path.resolve(argv[++i]);
    } else if (!arg.startsWith('--')) {
      positional.push(arg);
    }
  }

  const validScopes = new Set(['repo', 'hooks', 'skills', 'commands', 'agents']);
  if (positional.length > 0 && validScopes.has(positional[0])) {
    args.scope = positional[0];
  }

  return args;
}

// ── File System Helpers ───────────────────────────────────────────

function fileExists(p) { try { return fs.existsSync(p); } catch { return false; } }
function isDir(p) { try { return fs.statSync(p).isDirectory(); } catch { return false; } }
function readFile(p) { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } }
function countFiles(dir, pattern) {
  if (!isDir(dir)) return 0;
  try {
    const files = fs.readdirSync(dir);
    if (!pattern) return files.length;
    return files.filter(f => pattern.test(f)).length;
  } catch { return 0; }
}
function globCount(rootDir, globPattern) {
  // Simple wildcard counting — only one level deep
  if (!isDir(rootDir)) return 0;
  let count = 0;
  const regex = new RegExp('^' + globPattern.replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
  try {
    const entries = fs.readdirSync(rootDir);
    for (const entry of entries) {
      if (regex.test(entry)) count++;
    }
  } catch {}
  return count;
}

function findEccRoot(root) {
  // Walk up from root to find .claude directory (the ECC harness root)
  let dir = path.resolve(root);
  for (let i = 0; i < 10; i++) {
    const claudeDir = path.join(dir, '.claude');
    if (isDir(claudeDir)) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return root;
}

// ── Check Helpers ─────────────────────────────────────────────────

class Check {
  constructor(id, description) {
    this.id = id;
    this.description = description;
    this.passed = false;
    this.detail = '';
    this.points = 0;
    this.maxPoints = 1;
  }

  pass(detail = '') { this.passed = true; this.detail = detail; return this; }
  fail(detail = '') { this.passed = false; this.detail = detail; return this; }
  score(points, maxPoints) { this.points = points; this.maxPoints = maxPoints; return this; }
}

class Category {
  constructor(key, label, weight = 10) {
    this.key = key;
    this.label = label;
    this.weight = weight;
    this.checks = [];
    this.score = 0;
    this.maxScore = weight;
    this.applicable = true;
    this.findings = [];
  }

  addCheck(check) { this.checks.push(check); return this; }
  addFinding(severity, message, filePath) {
    this.findings.push({ severity, message, filePath: filePath || '' });
    return this;
  }

  computeScore() {
    if (!this.applicable) { this.score = 0; this.maxScore = 0; return; }
    if (this.checks.length === 0) { this.score = this.maxScore; return; }
    const totalPoints = this.checks.reduce((s, c) => s + c.points, 0);
    const totalMax = this.checks.reduce((s, c) => s + c.maxPoints, 0);
    this.score = totalMax > 0 ? Math.round((totalPoints / totalMax) * this.weight) : 0;
  }
}

// ── Category Auditors ─────────────────────────────────────────────

function auditToolCoverage(root, eccRoot) {
  const cat = new Category('tool_coverage', 'Tool Coverage', 10);
  const settingsPath = path.join(eccRoot, '.claude', 'settings.json');
  const localSettingsPath = path.join(eccRoot, '.claude', 'settings.local.json');
  const claudeJsonPath = path.join(eccRoot, '.claude.json');

  // Check settings.json permissions
  const settingsRaw = readFile(settingsPath);
  let settings = {};
  try { settings = JSON.parse(settingsRaw); } catch {}

  const permissions = settings.permissions || {};
  const allowRules = permissions.allow || [];
  const denyRules = permissions.deny || [];

  // Check: Read tool allowed
  const hasRead = allowRules.some(r => r.startsWith('Read(') || r === 'Read(*)');
  cat.addCheck(new Check('read_allowed', 'Read tool permitted')
    [hasRead ? 'pass' : 'fail'](hasRead ? 'Read(*) allowed' : 'Read tool not in allow list')
    .score(hasRead ? 1 : 0, 1));

  // Check: Write/Edit tools allowed
  const hasWrite = allowRules.some(r => r.startsWith('Write(') || r === 'Write(*)' || r.startsWith('Edit(') || r === 'Edit(*)');
  cat.addCheck(new Check('write_allowed', 'Write/Edit tools permitted')
    [hasWrite ? 'pass' : 'fail'](hasWrite ? 'Write/Edit in allow list' : 'Write/Edit not in allow list')
    .score(hasWrite ? 1 : 0, 1));

  // Check: Bash tool has safety constraints
  const hasBashAllow = allowRules.some(r => r.startsWith('Bash('));
  const hasDangerDeny = denyRules.some(r => r.includes('rm -rf') || r.includes('shutdown') || r.includes('chmod'));
  cat.addCheck(new Check('bash_safety', 'Bash tool has safety limits')
    [hasBashAllow && hasDangerDeny ? 'pass' : 'fail'](
      hasBashAllow && hasDangerDeny ? 'Bash allowed with deny guardrails' :
      hasBashAllow ? 'Bash allowed but no deny rules' : 'Bash not explicitly allowed'
    )
    .score((hasBashAllow ? 0.5 : 0) + (hasDangerDeny ? 0.5 : 0), 1));

  // Check: Web tools available
  const hasWebSearch = allowRules.some(r => r === 'WebSearch' || r.startsWith('WebSearch('));
  const hasWebFetch = allowRules.some(r => r === 'WebFetch' || r.startsWith('WebFetch('));
  cat.addCheck(new Check('web_tools', 'Web search/fetch available')
    [(hasWebSearch || hasWebFetch) ? 'pass' : 'fail'](
      [hasWebSearch && 'WebSearch', hasWebFetch && 'WebFetch'].filter(Boolean).join(', ') || 'None'
    )
    .score((hasWebSearch ? 0.5 : 0) + (hasWebFetch ? 0.5 : 0), 1));

  // Check: Glob/Grep available
  const hasGlob = allowRules.some(r => r.startsWith('Glob(') || r === 'Glob(*)');
  const hasGrep = allowRules.some(r => r.startsWith('Grep(') || r === 'Grep(*)');
  cat.addCheck(new Check('search_tools', 'Glob/Grep available')
    [(hasGlob && hasGrep) ? 'pass' : 'fail']('Glob + Grep for code search')
    .score((hasGlob ? 0.5 : 0) + (hasGrep ? 0.5 : 0), 1));

  // Check: MCP tools configured
  let mcpCount = 0;
  try {
    const claudeJson = JSON.parse(readFile(claudeJsonPath));
    const projectKey = root.replace(/\\/g, '/');
    const projects = claudeJson.projects || {};
    // Find matching project
    for (const [projPath, projConfig] of Object.entries(projects)) {
      const normalizedProj = projPath.replace(/\\/g, '/');
      if (projectKey.startsWith(normalizedProj) || normalizedProj.startsWith(projectKey)) {
        mcpCount = Object.keys(projConfig.mcpServers || {}).length;
        break;
      }
    }
  } catch {}
  cat.addCheck(new Check('mcp_tools', 'MCP servers configured')
    [mcpCount > 0 ? 'pass' : 'fail'](mcpCount > 0 ? `${mcpCount} MCP server(s)` : 'No MCP servers enabled')
    .score(Math.min(mcpCount, 5) / 5, 1));

  // Check: Task tools available
  const hasTaskTools = allowRules.some(r => r.startsWith('Task') || r === 'TaskCreate(*)' || r === 'TaskList(*)');
  cat.addCheck(new Check('task_tools', 'Task management tools')
    [hasTaskTools ? 'pass' : 'fail'](hasTaskTools ? 'Task tools in allow list' : 'Task tools not explicitly allowed')
    .score(hasTaskTools ? 1 : 0, 1));

  cat.computeScore();
  return cat;
}

function auditContextEfficiency(root, eccRoot) {
  const cat = new Category('context_efficiency', 'Context Efficiency', 10);
  const claudeignorePath = path.join(eccRoot, '.claude', '.claudeignore');

  // Check: .claudeignore exists and has content
  const ignoreContent = readFile(claudeignorePath);
  cat.addCheck(new Check('claudeignore_exists', '.claudeignore present')
    [fileExists(claudeignorePath) ? 'pass' : 'fail'](fileExists(claudeignorePath) ? 'Found' : 'Missing')
    .score(fileExists(claudeignorePath) ? 1 : 0, 1));

  // Check: .claudeignore covers key patterns
  const keyPatterns = ['node_modules', '.git/', 'dist/', 'build/', '.env', '*.log'];
  const coveredPatterns = keyPatterns.filter(p => ignoreContent.includes(p));
  cat.addCheck(new Check('claudeignore_coverage', '.claudeignore covers key patterns')
    [coveredPatterns.length >= 4 ? 'pass' : 'fail'](`${coveredPatterns.length}/${keyPatterns.length} key patterns covered`)
    .score(coveredPatterns.length / keyPatterns.length, 1));

  // Check: CLAUDE.md size (not too large)
  const claudeMdPath = path.join(eccRoot, '.claude', 'CLAUDE.md');
  const claudeMdContent = readFile(claudeMdPath);
  const claudeMdLines = claudeMdContent.split('\n').length;
  cat.addCheck(new Check('claudemd_size', 'CLAUDE.md is concise (<300 lines)')
    [claudeMdLines < 300 ? 'pass' : 'fail'](`${claudeMdLines} lines`)
    .score(claudeMdLines < 300 ? 1 : claudeMdLines < 500 ? 0.5 : 0, 1));

  // Check: ECC rules organized (not cluttered)
  const rulesDir = path.join(eccRoot, '.claude', 'rules', 'ecc');
  const ruleDirs = isDir(rulesDir) ? fs.readdirSync(rulesDir).filter(d => isDir(path.join(rulesDir, d))) : [];
  cat.addCheck(new Check('rules_organized', 'ECC rules organized by language')
    [ruleDirs.length >= 3 ? 'pass' : 'fail'](`${ruleDirs.length} language directories`)
    .score(Math.min(ruleDirs.length, 5) / 5, 1));

  // Check: Agents directory organized
  const agentsDir = path.join(eccRoot, '.claude', 'agents');
  const agentCount = countFiles(agentsDir, /\.md$/);
  cat.addCheck(new Check('agents_organized', 'Agents directory organized')
    [agentCount > 10 ? 'pass' : 'fail'](`${agentCount} agent definitions`)
    .score(Math.min(agentCount, 50) / 50, 1));

  cat.computeScore();
  return cat;
}

function auditQualityGates(root, eccRoot) {
  const cat = new Category('quality_gates', 'Quality Gates', 10);
  const scriptsDir = path.join(eccRoot, '.claude', 'scripts');
  const hooksDir = path.join(scriptsDir, 'hooks');
  const settingsPath = path.join(eccRoot, '.claude', 'settings.json');

  let settings = {};
  try { settings = JSON.parse(readFile(settingsPath)); } catch {}
  const hooks = settings.hooks || {};

  // Check: PreToolUse hooks exist
  const hasPreToolUse = !!(hooks.PreToolUse && hooks.PreToolUse.length > 0);
  cat.addCheck(new Check('pretooluse_hooks', 'PreToolUse hooks configured')
    [hasPreToolUse ? 'pass' : 'fail'](hasPreToolUse ? `${hooks.PreToolUse.length} matcher(s)` : 'None')
    .score(hasPreToolUse ? 1 : 0, 1));

  // Check: PostToolUse hooks exist
  const hasPostToolUse = !!(hooks.PostToolUse && hooks.PostToolUse.length > 0);
  cat.addCheck(new Check('posttooluse_hooks', 'PostToolUse hooks configured')
    [hasPostToolUse ? 'pass' : 'fail'](hasPostToolUse ? `${hooks.PostToolUse.length} matcher(s)` : 'None')
    .score(hasPostToolUse ? 1 : 0, 1));

  // Check: Stop hooks exist
  const hasStop = !!(hooks.Stop && hooks.Stop.length > 0);
  cat.addCheck(new Check('stop_hooks', 'Stop hooks configured')
    [hasStop ? 'pass' : 'fail'](hasStop ? `${hooks.Stop.length} matcher(s)` : 'None')
    .score(hasStop ? 1 : 0, 1));

  // Check: Dangerous command blocking
  const preToolUseBash = (hooks.PreToolUse || []).find(h => h.matcher === 'Bash');
  const hasDangerGuard = preToolUseBash && preToolUseBash.hooks && preToolUseBash.hooks.length > 0;
  cat.addCheck(new Check('danger_guard', 'Dangerous command guard active')
    [hasDangerGuard ? 'pass' : 'fail'](hasDangerGuard ? 'Bash PreToolUse guard found' : 'No Bash PreToolUse guard')
    .score(hasDangerGuard ? 1 : 0, 1));

  // Check: Block-no-verify hook
  const blockNoVerifyPath = path.join(hooksDir, 'block-no-verify.js');
  const hasBlockNoVerify = fileExists(blockNoVerifyPath);
  cat.addCheck(new Check('block_no_verify', 'block-no-verify hook script')
    [hasBlockNoVerify ? 'pass' : 'fail'](hasBlockNoVerify ? 'Found' : 'Missing')
    .score(hasBlockNoVerify ? 1 : 0, 1));

  // Check: Console.log detection
  const consoleLogPath = path.join(hooksDir, 'check-console-log.js');
  const hasConsoleCheck = fileExists(consoleLogPath);
  cat.addCheck(new Check('console_check', 'console.log detection hook')
    [hasConsoleCheck ? 'pass' : 'fail'](hasConsoleCheck ? 'Found' : 'Missing')
    .score(hasConsoleCheck ? 1 : 0, 1));

  // Check: Config protection hook
  const configProtectPath = path.join(hooksDir, 'config-protection.js');
  const hasConfigProtect = fileExists(configProtectPath);
  cat.addCheck(new Check('config_protect', 'Config file protection hook')
    [hasConfigProtect ? 'pass' : 'fail'](hasConfigProtect ? 'Found' : 'Missing')
    .score(hasConfigProtect ? 1 : 0, 1));

  // Check: File size guard
  let hasFileSizeGuard = false;
  const preToolUseAll = (hooks.PreToolUse || []).filter(h => h.matcher === '' || h.matcher === 'Write');
  for (const hook of preToolUseAll) {
    for (const h of (hook.hooks || [])) {
      if ((h.command || '').includes('file-size') || (h.command || '').includes('lines') || (h.command || '').includes('800')) {
        hasFileSizeGuard = true;
      }
    }
  }
  const fileSizeGuardPath = path.join(hooksDir, 'file-size-guard.js');
  const hasFileSizeGuardScript = fileExists(fileSizeGuardPath);
  cat.addCheck(new Check('file_size_guard', 'File size guard (>800 lines)')
    [(hasFileSizeGuard || hasFileSizeGuardScript) ? 'pass' : 'fail'](
      (hasFileSizeGuard || hasFileSizeGuardScript) ? 'Active' : 'Not configured'
    )
    .score((hasFileSizeGuard || hasFileSizeGuardScript) ? 1 : 0, 1));

  cat.computeScore();
  return cat;
}

function auditMemoryPersistence(root, eccRoot) {
  const cat = new Category('memory_persistence', 'Memory Persistence', 10);
  const memoryDir = path.join(eccRoot, '.claude', 'projects', 'C--Users-Administrator', 'memory');

  // Check: Memory directory exists
  cat.addCheck(new Check('memory_dir', 'Memory directory exists')
    [isDir(memoryDir) ? 'pass' : 'fail'](isDir(memoryDir) ? 'Found' : 'Missing')
    .score(isDir(memoryDir) ? 1 : 0, 1));

  // Check: MEMORY.md index exists
  const indexPath = path.join(memoryDir, 'MEMORY.md');
  const hasIndex = fileExists(indexPath);
  cat.addCheck(new Check('memory_index', 'MEMORY.md index file')
    [hasIndex ? 'pass' : 'fail'](hasIndex ? 'Found' : 'Missing')
    .score(hasIndex ? 1 : 0, 1));

  // Check: Memory file count
  const memoryFiles = isDir(memoryDir) ? fs.readdirSync(memoryDir).filter(f => f.endsWith('.md') && f !== 'MEMORY.md') : [];
  cat.addCheck(new Check('memory_count', 'Memory entries (>=10)')
    [memoryFiles.length >= 10 ? 'pass' : 'fail'](`${memoryFiles.length} memory files`)
    .score(Math.min(memoryFiles.length, 20) / 20, 1));

  // Check: Memory file frontmatter quality
  let frontmatterCount = 0;
  for (const f of memoryFiles.slice(0, 10)) {
    const content = readFile(path.join(memoryDir, f));
    if (content.startsWith('---')) frontmatterCount++;
  }
  cat.addCheck(new Check('memory_frontmatter', 'Memory files have frontmatter')
    [frontmatterCount >= 5 ? 'pass' : 'fail'](`${frontmatterCount}/${Math.min(memoryFiles.length, 10)} with frontmatter`)
    .score(frontmatterCount / Math.max(memoryFiles.length, 1), 1));

  // Check: Scheduled tasks
  const tasksPath = path.join(eccRoot, '.claude', 'scheduled_tasks.json');
  let taskCount = 0;
  try {
    const tasksData = JSON.parse(readFile(tasksPath));
    taskCount = (tasksData.tasks || []).length;
  } catch {}
  cat.addCheck(new Check('scheduled_tasks', 'Scheduled cron tasks')
    [taskCount > 0 ? 'pass' : 'fail'](`${taskCount} scheduled task(s)`)
    .score(Math.min(taskCount, 3) / 3, 1));

  cat.computeScore();
  return cat;
}

function auditEvalCoverage(root, eccRoot) {
  const cat = new Category('eval_coverage', 'Eval Coverage', 10);
  const scriptsDir = path.join(eccRoot, '.claude', 'scripts');
  const testsDir = path.join(eccRoot, '.claude', 'tests');

  // Check: Tests directory
  cat.addCheck(new Check('tests_dir', 'Tests directory exists')
    [isDir(testsDir) ? 'pass' : 'fail'](isDir(testsDir) ? 'Found' : 'Missing')
    .score(isDir(testsDir) ? 1 : 0, 1));

  // Check: Test files count
  const testFiles = isDir(testsDir) ? fs.readdirSync(testsDir).filter(f => f.endsWith('.test.js') || f.endsWith('.test.ts') || f.endsWith('.spec.js')) : [];
  cat.addCheck(new Check('test_files', 'Test files in tests/')
    [testFiles.length > 0 ? 'pass' : 'fail'](`${testFiles.length} test file(s)`)
    .score(Math.min(testFiles.length, 10) / 10, 1));

  // Check: Hook scripts have corresponding tests
  const hooksDir = path.join(scriptsDir, 'hooks');
  const hookFiles = isDir(hooksDir) ? fs.readdirSync(hooksDir).filter(f => f.endsWith('.js')) : [];
  const testedHooks = hookFiles.filter(f => {
    const base = f.replace('.js', '');
    return testFiles.some(t => t.includes(base));
  });
  cat.addCheck(new Check('hook_test_coverage', 'Hook scripts have tests')
    [testedHooks.length > 0 ? 'pass' : 'fail'](
      hookFiles.length > 0 ? `${testedHooks.length}/${hookFiles.length} hooks tested` : 'No hooks to test'
    )
    .score(hookFiles.length > 0 ? testedHooks.length / hookFiles.length : 1, 1));

  // Check: harness-audit self-test
  const auditScriptPath = path.join(scriptsDir, 'harness-audit.js');
  const auditTestPath = path.join(testsDir, 'harness-audit.test.js');
  cat.addCheck(new Check('audit_self_test', 'harness-audit has self-test')
    [fileExists(auditTestPath) ? 'pass' : 'fail'](fileExists(auditTestPath) ? 'Found' : 'Not yet — run /evolve to scaffold')
    .score(fileExists(auditTestPath) ? 1 : 0.3, 1));

  cat.computeScore();
  return cat;
}

function auditSecurityGuardrails(root, eccRoot) {
  const cat = new Category('security_guardrails', 'Security Guardrails', 10);
  const scriptsDir = path.join(eccRoot, '.claude', 'scripts');
  const hooksDir = path.join(scriptsDir, 'hooks');
  const settingsPath = path.join(eccRoot, '.claude', 'settings.json');

  let settings = {};
  try { settings = JSON.parse(readFile(settingsPath)); } catch {}

  // Check: Deny rules for dangerous operations
  const denyRules = (settings.permissions || {}).deny || [];
  const keyDenyPatterns = ['rm -rf', 'shutdown', 'chmod 777', 'push --force'];
  const coveredDenies = keyDenyPatterns.filter(p => denyRules.some(d => d.includes(p)));
  cat.addCheck(new Check('deny_rules', 'Deny rules for dangerous ops')
    [coveredDenies.length >= 3 ? 'pass' : 'fail'](`${coveredDenies.length}/${keyDenyPatterns.length} key patterns blocked`)
    .score(coveredDenies.length / keyDenyPatterns.length, 1));

  // Check: Secrets detection in settings
  const settingsRaw = readFile(settingsPath);
  const hasHardcodedSecrets = /"(?:api_key|apiKey|token|secret|password)"\s*:\s*"[A-Za-z0-9_-]{20,}"/i.test(settingsRaw);
  cat.addCheck(new Check('no_hardcoded_secrets', 'No hardcoded secrets in config')
    [!hasHardcodedSecrets ? 'pass' : 'fail'](hasHardcodedSecrets ? 'HARDCODED SECRETS FOUND' : 'Clean')
    .score(!hasHardcodedSecrets ? 1 : 0, 1));

  // Check: Security reviewer agent available
  const securityAgentPath = path.join(eccRoot, '.claude', 'agents', 'security-reviewer.md');
  const hasSecurityAgent = fileExists(securityAgentPath);
  cat.addCheck(new Check('security_agent', 'Security reviewer agent')
    [hasSecurityAgent ? 'pass' : 'fail'](hasSecurityAgent ? 'Found' : 'Missing')
    .score(hasSecurityAgent ? 1 : 0, 1));

  // Check: PermissionRequest hook for external auth
  const hooks = settings.hooks || {};
  const hasPermissionHook = !!(hooks.PermissionRequest && hooks.PermissionRequest.length > 0);
  cat.addCheck(new Check('permission_hook', 'Permission request hook')
    [hasPermissionHook ? 'pass' : 'fail'](hasPermissionHook ? 'Active' : 'Not configured')
    .score(hasPermissionHook ? 1 : 0, 1));

  // Check: .env in .claudeignore
  const ignoreContent = readFile(path.join(eccRoot, '.claude', '.claudeignore'));
  const envInIgnore = ignoreContent.includes('.env');
  cat.addCheck(new Check('env_in_ignore', '.env in .claudeignore')
    [envInIgnore ? 'pass' : 'fail'](envInIgnore ? 'Covered' : 'Not covered — secrets may leak to context')
    .score(envInIgnore ? 1 : 0, 1));

  cat.computeScore();
  return cat;
}

function auditCostEfficiency(root, eccRoot) {
  const cat = new Category('cost_efficiency', 'Cost Efficiency', 10);
  const settingsPath = path.join(eccRoot, '.claude', 'settings.json');

  let settings = {};
  try { settings = JSON.parse(readFile(settingsPath)); } catch {}

  // Check: Model routing configured
  const env = settings.env || {};
  const hasModelConfig = !!(env.ANTHROPIC_MODEL || env.ANTHROPIC_DEFAULT_SONNET_MODEL);
  cat.addCheck(new Check('model_config', 'Model configuration in settings')
    [hasModelConfig ? 'pass' : 'fail'](hasModelConfig ? 'Explicit model(s) set' : 'Using defaults')
    .score(hasModelConfig ? 1 : 0.5, 1));

  // Check: .claudeignore reduces context waste
  const ignorePath = path.join(eccRoot, '.claude', '.claudeignore');
  const ignoreLines = readFile(ignorePath).split('\n').filter(l => l.trim() && !l.startsWith('#'));
  cat.addCheck(new Check('ignore_rules', 'Context filter rules')
    [ignoreLines.length > 20 ? 'pass' : 'fail'](`${ignoreLines.length} active filter rules`)
    .score(Math.min(ignoreLines.length, 60) / 60, 1));

  // Check: CLAUDE.md directives avoid waste
  const claudeMdPath = path.join(eccRoot, '.claude', 'CLAUDE.md');
  const claudeMdContent = readFile(claudeMdPath);
  const hasSkillInstructions = claudeMdContent.includes('Skill') || claudeMdContent.includes('skill');
  const hasCacheInstructions = claudeMdContent.includes('cache') || claudeMdContent.includes('context');
  cat.addCheck(new Check('claudemd_efficiency', 'CLAUDE.md includes efficiency directives')
    [(hasSkillInstructions || hasCacheInstructions) ? 'pass' : 'fail'](
      [hasSkillInstructions && 'Skill reference', hasCacheInstructions && 'Context guidance'].filter(Boolean).join(', ') || 'None'
    )
    .score((hasSkillInstructions ? 0.5 : 0) + (hasCacheInstructions ? 0.5 : 0), 1));

  cat.computeScore();
  return cat;
}

function auditGitHubIntegration(root, eccRoot) {
  const cat = new Category('github_integration', 'GitHub Integration', 10);

  // Check: .github directory
  const githubDir = path.join(root, '.github');
  cat.addCheck(new Check('github_dir', '.github directory exists')
    [isDir(githubDir) ? 'pass' : 'fail'](isDir(githubDir) ? 'Found' : 'Missing')
    .score(isDir(githubDir) ? 1 : 0, 1));

  // Check: GitHub workflows
  const workflowsDir = path.join(githubDir, 'workflows');
  const workflowCount = countFiles(workflowsDir, /\.ya?ml$/);
  cat.addCheck(new Check('github_workflows', 'GitHub Actions workflows')
    [workflowCount > 0 ? 'pass' : 'fail'](`${workflowCount} workflow(s)`)
    .score(Math.min(workflowCount, 3) / 3, 1));

  // Check: gh CLI available
  let ghAvailable = false;
  try { require('child_process').execSync('gh --version', { stdio: 'pipe' }); ghAvailable = true; } catch {}
  cat.addCheck(new Check('gh_cli', 'GitHub CLI available')
    [ghAvailable ? 'pass' : 'fail'](ghAvailable ? 'gh installed' : 'gh not found')
    .score(ghAvailable ? 1 : 0, 1));

  // Check: Git repo
  const gitDir = path.join(root, '.git');
  const isGitRepo = isDir(gitDir);
  cat.addCheck(new Check('git_repo', 'Git repository initialized')
    [isGitRepo ? 'pass' : 'fail'](isGitRepo ? '.git found' : 'Not a git repo')
    .score(isGitRepo ? 1 : 0, 1));

  cat.computeScore();
  return cat;
}

function auditDeployIntegration(root, eccRoot, key, label, markerFiles) {
  const cat = new Category(key, label, 10);

  const hasMarker = markerFiles.some(f => fileExists(path.join(root, f)));
  if (!hasMarker) {
    cat.applicable = false;
    return cat;
  }

  const markerFile = markerFiles.find(f => fileExists(path.join(root, f)));
  cat.addCheck(new Check('marker_present', `${label} config detected`)
    .pass(`Found: ${markerFile}`)
    .score(1, 1));

  // Check for deployment-related MCP or tooling
  const lowerKey = key.split('_')[0];
  cat.addCheck(new Check('deploy_tooling', `${label} tooling available`)
    .fail('Check for deploy config completeness')
    .score(0.5, 1));

  cat.computeScore();
  return cat;
}

// ── Main Audit Engine ─────────────────────────────────────────────

function runAudit(args) {
  const root = path.resolve(args.root);
  const eccRoot = findEccRoot(root);

  const categories = [];

  // Always-applicable categories
  categories.push(auditToolCoverage(root, eccRoot));
  categories.push(auditContextEfficiency(root, eccRoot));
  categories.push(auditQualityGates(root, eccRoot));
  categories.push(auditMemoryPersistence(root, eccRoot));
  categories.push(auditEvalCoverage(root, eccRoot));
  categories.push(auditSecurityGuardrails(root, eccRoot));
  categories.push(auditCostEfficiency(root, eccRoot));
  categories.push(auditGitHubIntegration(root, eccRoot));

  // Conditional deploy integrations
  categories.push(auditDeployIntegration(root, eccRoot, 'vercel_integration', 'Vercel Integration',
    ['vercel.json', '.vercel/']));
  categories.push(auditDeployIntegration(root, eccRoot, 'netlify_integration', 'Netlify Integration',
    ['netlify.toml', '.netlify/']));
  categories.push(auditDeployIntegration(root, eccRoot, 'cloudflare_integration', 'Cloudflare Integration',
    ['wrangler.toml', 'wrangler.jsonc']));
  categories.push(auditDeployIntegration(root, eccRoot, 'fly_integration', 'Fly Integration',
    ['fly.toml']));

  // Compute totals
  const applicable = categories.filter(c => c.applicable);
  const overallScore = applicable.reduce((s, c) => s + c.score, 0);
  const maxScore = applicable.reduce((s, c) => s + c.maxScore, 0);

  // Generate top actions
  const topActions = [];
  for (const cat of applicable) {
    const failedChecks = cat.checks.filter(c => !c.passed);
    const priority = cat.score < cat.maxScore * 0.5 ? 'HIGH' : cat.score < cat.maxScore * 0.8 ? 'MEDIUM' : 'LOW';

    for (const check of failedChecks) {
      if (topActions.length >= 5) break;
      topActions.push({
        category: cat.label,
        check: check.description,
        detail: check.detail,
        priority,
        action: `Improve ${cat.label}: ${check.description}`,
      });
    }
  }

  // Sort by priority
  const priorityOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 };
  topActions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return {
    rubric_version: '2026-05-19',
    scope: args.scope,
    root,
    eccRoot,
    overall_score: overallScore,
    max_score: maxScore,
    score_pct: maxScore > 0 ? Math.round((overallScore / maxScore) * 100) : 0,
    applicable_count: applicable.length,
    category_count: categories.length,
    categories: applicable.map(c => ({
      key: c.key,
      label: c.label,
      score: c.score,
      maxScore: c.maxScore,
      pct: c.maxScore > 0 ? Math.round((c.score / c.maxScore) * 100) : 0,
      checks: c.checks.map(ch => ({
        id: ch.id,
        description: ch.description,
        passed: ch.passed,
        detail: ch.detail,
      })),
      findings: c.findings,
    })),
    top_actions: topActions.slice(0, 5),
    suggested_skills: suggestSkills(applicable),
  };
}

function suggestSkills(categories) {
  const suggestions = [];
  const lowScoring = categories.filter(c => c.maxScore > 0 && c.score / c.maxScore < 0.6);

  for (const cat of lowScoring) {
    switch (cat.key) {
      case 'quality_gates':
        suggestions.push('hookify', 'hookify-configure');
        break;
      case 'memory_persistence':
        suggestions.push('claude-mem:mem-search', 'claude-mem:knowledge-agent');
        break;
      case 'eval_coverage':
        suggestions.push('tdd', 'agent-eval');
        break;
      case 'security_guardrails':
        suggestions.push('security-audit', 'secrets-management');
        break;
      case 'github_integration':
        suggestions.push('github-actions-gen', 'github-actions-templates');
        break;
      case 'tool_coverage':
        suggestions.push('update-config');
        break;
    }
  }

  return [...new Set(suggestions)].slice(0, 5);
}

// ── Output Formatters ─────────────────────────────────────────────

function formatText(result) {
  const lines = [];
  lines.push('');
  lines.push('═══ Harness Audit ═══');
  lines.push(`Score: ${result.overall_score}/${result.max_score} (${result.score_pct}%)`);
  lines.push(`Scope: ${result.scope} | Root: ${result.root}`);
  lines.push(`Categories: ${result.applicable_count} applicable / ${result.category_count} total`);
  lines.push('');

  for (const cat of result.categories) {
    const bar = renderBar(cat.pct);
    const icon = cat.pct >= 80 ? '✅' : cat.pct >= 50 ? '⚠️' : '❌';
    lines.push(`${icon} ${cat.label}: ${cat.score}/${cat.maxScore} ${bar}`);

    for (const check of cat.checks) {
      const mark = check.passed ? '  ✓' : '  ✗';
      lines.push(`${mark} ${check.description} — ${check.detail}`);
    }
    lines.push('');
  }

  lines.push('─── Top Actions ───');
  result.top_actions.forEach((action, i) => {
    lines.push(`${i + 1}) [${action.priority}] ${action.action}`);
    lines.push(`   ${action.detail}`);
  });

  if (result.suggested_skills.length > 0) {
    lines.push('');
    lines.push(`Suggested skills: ${result.suggested_skills.map(s => `/${s}`).join(', ')}`);
  }

  lines.push('');
  return lines.join('\n');
}

function renderBar(pct) {
  const filled = Math.round(pct / 10);
  const empty = 10 - filled;
  return `[${'█'.repeat(filled)}${'░'.repeat(empty)}]`;
}

function formatJson(result) {
  return JSON.stringify(result, null, 2);
}

// ── Entry Point ───────────────────────────────────────────────────

function main() {
  const args = parseArgs(process.argv);
  const result = runAudit(args);

  if (args.format === 'json') {
    process.stdout.write(formatJson(result) + '\n');
  } else {
    process.stdout.write(formatText(result) + '\n');
  }

  // Exit with non-zero if score is below 50%
  process.exit(result.score_pct < 50 ? 1 : 0);
}

if (require.main === module) {
  main();
}

module.exports = { runAudit, parseArgs, formatText, formatJson };
