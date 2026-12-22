---
name: testing-qa
description: End-to-end QA and regression testing skill for Wealthly. Use after fixes, feature work, API changes, UI changes, or before declaring the application production-ready.
---

# Wealthly Testing & QA Skill

## Testing Philosophy
Do not assume code works because it compiles.

## Test Layers
1. Static/code inspection
2. Build/type/lint checks when available
3. Unit tests where available
4. API/integration tests
5. Browser/runtime tests
6. Responsive checks
7. Regression checks

## For Major Features
Test:
- Happy path
- Invalid input
- Empty data
- Network/API failure
- Unauthorized access
- Refresh/navigation
- Duplicate submission
- Mobile layout

## Rules
- Reproduce bugs before fixing where practical.
- Verify the fix.
- Re-test related functionality.
- Never hide failures merely to make tests pass.
- Report unresolved issues honestly.
