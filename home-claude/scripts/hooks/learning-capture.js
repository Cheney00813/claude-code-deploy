/**
 * Learning Capture Hook (PostToolUse)
 * Tracks tool activity, writes review-pending trigger after productive task chain.
 */
var fs = require('fs');
var path = require('path');
var HOME = process.env.HOME || process.env.USERPROFILE;
var STATE_DIR = path.join(HOME, '.claude', 'state');
var TOOLS = ['Write', 'Edit', 'MultiEdit', 'Bash'];

function now() { return new Date().toISOString(); }

function rj(fp, fb) {
  try { if (fs.existsSync(fp)) return JSON.parse(fs.readFileSync(fp, 'utf8')); } catch (e) {}
  return fb;
}

function wj(fp, d) {
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, JSON.stringify(d, null, 2), 'utf8');
}

var tn = process.env.CLAUDE_TOOL_NAME || '';
if (!TOOLS.includes(tn)) process.exit(0);

var act = rj(path.join(STATE_DIR, 'task-activity.json'), { sessions: {} });
var sid = process.env.CLAUDE_SESSION_ID || 'unknown';
if (!act.sessions[sid]) act.sessions[sid] = { toolCount: 0, lastToolTime: null, toolTypes: [] };

act.sessions[sid].toolCount += 1;
act.sessions[sid].lastToolTime = now();
act.sessions[sid].toolTypes.push({ tool: tn, time: now() });

wj(path.join(STATE_DIR, 'task-activity.json'), act);

if (act.sessions[sid].toolCount >= 3) {
  wj(path.join(STATE_DIR, 'review-pending.json'), {
    session_id: sid, toolCount: act.sessions[sid].toolCount,
    lastTool: tn, timestamp: now(), status: 'pending_review'
  });
}
