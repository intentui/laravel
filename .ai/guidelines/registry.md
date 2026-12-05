## Shadcn Registry

- To install the date picker, run:
    - `npx shadcn@latest add @irsyad/date-picker --yes`
- Do not use the token or temp path workflow for this component. Do not run:
    - `REGISTRY_TOKEN="x|xxxxxx" npx shadcn@latest add @irsyad/date-picker --yes --path /tmp/irsyad-date`

## UI Components

- Prefer existing components under `resources/js/components/ui/` whenever possible.
- If you need a new UI component:
    - First, search the Shadcn Registry for an equivalent component.
    - If none fits, create it locally and match conventions used by sibling components in the same folder.
- Use `search-docs` to pull exact examples from official documentation when needed. Do not guess APIs or props.
- Do not set an explicit size on icons when they are inside components that already control sizing, such as `Button`, `Input`, and similar UI components.
- Only set an explicit icon size when the icon is used outside those components, where sizing is not automatically handled.
- Do not add custom classes to existing UI components (for example: `<Text className="text-muted-fg text-sm">...</Text>`). These components are already styled to match the system.
- Only apply `className` if there is a clear, necessary exception and no existing component or prop supports the requirement.
- Use `resources/js/components/ui/select` when the option list is small and easy to scan.
- Use `resources/js/components/ui/combobox` when the option list is large, frequently searched, or unwieldy in a dropdown.
