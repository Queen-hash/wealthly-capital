---
name: production-readiness
description: Final release-readiness gate for Wealthly before public promotion. Use after implementation and QA to verify functionality, configuration, reliability, security baseline, responsive UX, and remaining blockers.
---

# Wealthly Production Readiness Skill

## Release Gate

Verify:
- Frontend builds
- Backend starts
- API connectivity works
- Database connectivity works
- Authentication works
- Authorization works
- Core user flows work
- Error handling works
- Loading/empty states work
- Responsive layouts work
- No critical console/runtime errors remain
- No secrets are exposed
- Production environment configuration is understood
- Known blockers are documented

## Status
Return exactly one:
- NOT READY
- READY WITH WARNINGS
- PRODUCTION READY

Never mark PRODUCTION READY with unresolved critical issues.

## Final Report
Include:
- What was verified
- What was fixed
- Remaining warnings
- Remaining blockers
- Tests performed
- Release recommendation
