# Code style rules

## Django / Python
- PEP8 strictly — 88 char line limit (Black formatter)
- Imports: stdlib → third-party → Django → local (isort order)
- All functions and methods need docstrings if logic is non-obvious
- Use f-strings — never .format() or % formatting
- Models: always define __str__ and class Meta: ordering
- Views: thin views — logic lives in model methods or service layer

## React / TypeScript
- Functional components only — no class components
- Props always typed with TypeScript interface (not type alias)
- No any type — ever
- Component files: PascalCase (RackDiagram.tsx)
- Hook files: camelCase starting with use (useAssets.ts)
- No default exports on hooks — named exports only