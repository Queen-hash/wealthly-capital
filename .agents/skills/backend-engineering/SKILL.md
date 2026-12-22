---
name: backend-engineering
description: Backend engineering skill for Wealthly covering API routes, controllers/services, authentication, authorization, validation, business logic, database access, errors, and reliability.
---

# Wealthly Backend Engineering Skill

## Rules
- Inspect the actual backend framework and structure before changing it.
- Keep business rules on the server where appropriate.
- Validate untrusted input server-side.
- Enforce authorization server-side.
- Return consistent HTTP status codes and error structures.
- Do not leak stack traces, secrets, SQL details, or internal configuration to users.
- Keep database operations safe and predictable.
- Avoid destructive schema changes unless explicitly required.
- Preserve existing API contracts unless the contract itself is incorrect and both consumers are updated.
