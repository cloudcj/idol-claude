# Testing rules

## Backend (pytest-django)
- Every new model needs a factory (use factory_boy)
- Every new API endpoint needs: 200 happy path, 400 validation fail,
  401 unauthenticated, 403 wrong role
- Test the U-slot overlap logic explicitly — it is critical
- Use @pytest.mark.django_db on all DB tests
- No mocking the database — use the test DB

## Frontend (Vitest + RTL)
- Test behavior, not implementation
- Mock all API calls via msw (Mock Service Worker)
- Rack diagram: test that occupied slots render with correct color
- Do not test Tailwind class names — test visible text and states