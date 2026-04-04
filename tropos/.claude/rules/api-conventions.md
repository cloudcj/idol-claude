# API conventions

- All routes: /api/v1/resource/ and /api/v1/resource/{id}/
- Use ViewSet + DefaultRouter — no manual urlpatterns for CRUD
- Filtering via django-filter — never manual query param parsing
- Pagination: PageNumberPagination, page_size=25
- Error format always: {"field": ["error message"]} (DRF default)
- Soft delete returns 204 — never 404 on already-deleted items
- List endpoints: use lightweight serializer (id, name, status only)
- Detail endpoints: use full serializer with nested relations