---
name: db-migration
description: Guides through planning and implementing database migrations safely.
---

# Skill: Database migration

# Triggers: "add field", "change model", "new model", "alter column"

1. Show me the model change in models.py first
2. Run: python manage.py makemigrations --name describe_the_change
3. Show me the generated migration file content
4. Check for data migrations needed (e.g. backfilling a new field)
5. Run: python manage.py migrate
6. Confirm with: python manage.py migrate --check

Never skip step 3 — I always review migrations before they run.