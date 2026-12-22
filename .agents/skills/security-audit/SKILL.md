---
name: security-audit
description: Defensive security baseline audit skill for Wealthly. Use to inspect authentication, authorization, secrets, input validation, CORS, sensitive data exposure, and common application security risks.
---

# Wealthly Security Audit Skill

## Scope
Defensive application security only.

## Check
- Secrets and credentials
- Environment variables
- Authentication
- Authorization
- Session/token handling
- Input validation
- Injection risks
- Unsafe HTML rendering
- CORS
- Sensitive data exposure
- Error leakage
- Insecure client-side trust

## Rules
- Never expose secrets.
- Never perform destructive security testing.
- Never bypass real user authorization.
- Treat frontend checks as insufficient for authorization.
- Report severity and affected component.
- Fix root causes when explicitly authorized.
