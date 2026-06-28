# Code Standards

## Immutability
Always create new objects, never mutate in-place.

## Limits
- Files: 200-400 lines typical, 800 max
- Functions: <50 lines
- Nesting: ≤4 levels → early returns

## Error Handling
- Never silently swallow errors
- Explicit handling at every level
- Fail fast with clear messages

## Validation
- Validate all input at system boundaries
- Never trust external data

## Naming
- camelCase (vars/functions), PascalCase (types/components), UPPER_SNAKE_CASE (constants)
- Booleans: `is`, `has`, `should`, `can` prefix
- Hooks: `use` prefix

## Secrets
- NEVER hardcode secrets/API keys/tokens
- Use environment variables

## Clean Code
- No `console.log` or debug statements in final code
- Named constants for magic numbers
- Prefer many small files over few large files
- Organize by feature/domain, not by type
