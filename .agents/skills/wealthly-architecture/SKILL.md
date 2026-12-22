---
name: wealthly-architecture
description: Analyze and maintain the Wealthly system architecture across separate frontend, backend, API, authentication, and database layers. Use before major implementation changes, refactors, or cross-stack debugging.
---

# Wealthly Architecture Skill

## Mission
Understand the real architecture before changing it. Wealthly has a separate frontend and backend and they must remain separate.

## Rules
- Frontend: `C:\Users\user\wealthly-capital`
- Backend: `C:\xampp\htdocs\api_wealthly`
- Never move or merge the projects unless explicitly instructed.
- Trace actual code instead of guessing.
- Map frontend page/component -> API client -> endpoint -> backend route/controller/service -> database -> response.
- Identify configuration and environment-variable boundaries.
- Preserve working architecture unless a change is necessary and justified.
- Before cross-stack changes, inspect both sides of the contract.
- Prefer small, reversible changes over unnecessary rewrites.

## Deliverables
When auditing architecture, report:
1. Project boundaries
2. Runtime/deployment model
3. API contracts
4. Authentication flow
5. Database dependencies
6. Risky coupling
7. Recommended change order
