---
name: new-feature
description: Guides Claude through planning, building, and testing new features in the correct backend-first sequence.

---

# Skill: Add a new feature

# Triggers: "add", "build", "create", "implement" + feature name

When implementing any new feature, always follow this sequence:

## Step 1 — Plan (before touching any file)
1. Which feature number from CLAUDE.md build order is this?
2. List every backend file to create or modify
3. List every frontend file to create or modify
4. List any new DB migrations needed
5. Any new packages required?
→ Wait for user approval before Step 2

## Step 2 — Backend first
1. Model changes → run makemigrations → show migration file
2. Serializer (list + detail if needed)
3. ViewSet + register in router
4. Write pytest tests → run pytest → confirm pass

## Step 3 — Frontend
1. React Query hook in src/api/
2. Feature component in src/features/
3. Wire into page + router
4. Run pnpm test — confirm pass

## Step 4 — Done check
- python manage.py migrate --check passes?
- No .delete() calls introduced?
- No localStorage usage for tokens?
- Write conventional commit message