---
name: api-integration
description: Cross-stack API contract and integration skill for Wealthly. Use when debugging frontend/backend communication, authentication headers, cookies, CORS, payloads, responses, or endpoint mismatches.
---

# Wealthly API Integration Skill

## Mission
Make the real frontend-to-backend contract reliable.

## For Every Endpoint Verify
- URL
- HTTP method
- Query/path parameters
- Request body
- Headers
- Authentication
- Content type
- Response shape
- Status codes
- Error shape
- CORS behavior
- Timeout/network behavior

## Rules
- Never invent endpoints.
- Never infer response fields without checking backend code.
- If frontend and backend disagree, identify the exact mismatch.
- Fix both sides when required.
- Test successful and failed requests.
