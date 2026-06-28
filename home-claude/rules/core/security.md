# Security Essentials

## Before ANY commit
- [ ] No hardcoded secrets (API keys, passwords, tokens)
- [ ] All user inputs validated
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (sanitized HTML)
- [ ] CSRF protection enabled
- [ ] Rate limiting on endpoints
- [ ] Error messages don't leak sensitive data

## Secret Management
- Environment variables or secret manager only
- Validate required secrets at startup
- Rotate exposed secrets immediately

## Security Response
1. STOP immediately
2. Fix CRITICAL issues before continuing
3. Review entire codebase for similar issues

> Detail: use `security-audit` or `security-reviewer` skill
