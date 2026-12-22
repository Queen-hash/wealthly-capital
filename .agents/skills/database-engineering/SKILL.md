---
name: database-engineering
description: Database reliability skill for Wealthly covering schema, queries, relationships, validation, data integrity, indexing, migrations, and safe data access.
---

# Wealthly Database Engineering Skill

## Rules
- Inspect the actual database layer before changing queries or schema.
- Preserve existing data.
- Prefer parameterized/safe queries.
- Validate data at the appropriate application and database layers.
- Check nullability, uniqueness, relationships, and constraints.
- Avoid N+1 query patterns where relevant.
- Do not delete or reset production-like data.
- Use migrations when the project has a migration system.
- Verify changes against real application flows.
