# Promotion Pipeline

Rules engine for promoting structured learnings into permanent behavioral change.

## Pipeline Stages

```
Observation (hook capture)
  → Learning entry (LEARNINGS.md, status: proposed)
    → Reviewer validation (confidence >= 0.5 → status: accepted)
      → CLAUDE.md amendment (recurrence >= 3, 30d window, >= 2 distinct sessions)
        → Extracted skill (recurrence >= 5, confidence >= 0.8, stable 60+ days)
```

## Stage Gates

### Gate 1: Capture → Proposed
- Hook detects actionable event (error, correction, feature request, knowledge gap, best practice)
- Event written to appropriate log with status `proposed`
- Required: pattern_key assigned, area tagged

### Gate 2: Proposed → Accepted
- Reviewer (Feedback Loop skill) evaluates entry
- Required: confidence >= 0.5, evidence links present
- If confidence < 0.5: status stays `proposed` for re-evaluation
- If 3 evaluations all return confidence < 0.3: status → `rejected`

### Gate 3: Accepted → Promoted (CLAUDE.md)
- `promotion-check.js` scans daily
- Required: recurrence >= 3, 30-day window, >= 2 distinct sessions, confidence >= 0.8
- Result: pattern written to CLAUDE.md as permanent rule/instruction
- Entry status → `promoted`, target file recorded

### Gate 4: Promoted → Extracted Skill
- Required: recurrence >= 5, stable 60+ days with no reversions, broadly applicable
- Result: new skill directory created from template
- Entry status → `promoted_to_skill`, skill path recorded

## Anti-Promotion (Demotion)
- Any promoted pattern that is reverted or contradicted within 30 days: demoted back to `accepted`
- Demotion recorded in evolution-state.json with reason
- 3 demotions for same pattern_key: entry archived, status → `rejected`

## State Tracking
All promotion events written to `~/.claude/state/evolution-state.json`:
```json
{
  "promotions": [
    {
      "learning_id": "learn-001",
      "from_status": "accepted",
      "to_status": "promoted",
      "target_file": "CLAUDE.md",
      "timestamp": "2026-06-25T...",
      "session_id": "..."
    }
  ],
  "demotions": [],
  "skill_extractions": []
}
```
