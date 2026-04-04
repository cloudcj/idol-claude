# Code review

Review the current git diff as a senior Django + React engineer.

Check for:
- Missing migrations after model changes
- Any .delete() calls (should be soft delete only)
- Exposed password fields in serializers
- Raw SQL where ORM should be used
- Inline styles in React components (use Tailwind only)
- API calls made directly in components (should use src/api/ hooks)
- Missing U-slot overlap validation on Asset save
- Any JWT stored in localStorage

Output a markdown report with sections:
Critical | Warnings | Suggestions