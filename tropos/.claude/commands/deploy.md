# Pre-deploy checklist

Run through this before every deployment:

1. python manage.py migrate --check — no pending migrations?
2. python manage.py check --deploy — Django security checks pass?
3. pytest --tb=short — all backend tests pass?
4. pnpm test run — all frontend tests pass?
5. pnpm build — frontend builds without errors?
6. Check .env.production has no DEBUG=True
7. Check ALLOWED_HOSTS is set correctly

Report pass/fail for each step.
If anything fails, stop and tell me what to fix before proceeding.