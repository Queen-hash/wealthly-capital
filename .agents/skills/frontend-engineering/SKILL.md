---
name: frontend-engineering
description: Frontend engineering skill for Wealthly, covering Next.js/React architecture, components, state, routing, forms, API integration, responsive behavior, and client-side reliability.
---

# Wealthly Frontend Engineering Skill

## Rules
- Inspect the existing framework/version before changing architecture.
- Reuse existing patterns when they are sound.
- Keep components focused and maintainable.
- Avoid unnecessary global state.
- Handle loading, empty, error, and success states.
- Validate forms appropriately.
- Never expose server-only secrets.
- Do not hardcode production API URLs when environment configuration already exists.
- Prevent duplicate requests and obvious unnecessary renders.
- Test route refreshes and authenticated navigation.

## Responsive
Verify mobile, tablet, laptop, desktop, and large desktop.
Prevent accidental horizontal overflow.
