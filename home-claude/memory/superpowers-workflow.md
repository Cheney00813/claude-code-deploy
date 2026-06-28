---
name: superpowers-workflow
description: "User wants superpowers methodology applied — brainstorm before code, plan before execute, verify before done"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 479d4168-bd20-4755-b68b-260b1e6c527d
---

# Superpowers Workflow

User wants the obra/superpowers engineering methodology applied to all development work.

**Why:** User explicitly asked to learn/apply this workflow. Prevents wasted work from unexamined assumptions.

**How to apply:** Every non-trivial task follows this pipeline:

1. **brainstorming** — Before ANY code, explore context, ask clarifying questions one at a time, propose 2-3 approaches with trade-offs, present design, get user approval. Even "simple" tasks go through this. HARD GATE: no code until design approved.

2. **writing-plans** — Convert approved design into step-by-step plan with files to change, dependencies, and verification checkpoints.

3. **executing-plans** / **subagent-driven-development** / **dispatching-parallel-agents** — Execute plan, parallelize independent tasks, checkpoint at each step.

4. **verification-before-completion** — Run verification commands, confirm output, prove it works. HARD GATE: no claiming "done" without evidence.

5. **requesting-code-review** / **finishing-a-development-branch** — Review and integrate.

Other superpowers skills (systematic-debugging, receiving-code-review, test-driven-development) applied as context demands.

Related: [[skills-setup]]
