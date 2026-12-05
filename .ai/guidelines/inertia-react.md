## Inertia

- Inertia.js components should be placed in the `resources/js/pages` directory unless specified differently in the JS
  bundler (`vite.config.js`).
- Use `Inertia::render()` for server-side routing instead of traditional Blade views.
- Use the `search-docs` tool for accurate guidance on all things Inertia.

```php
// routes/web.php example
Route::get('/users', function () {
    return inertia('users/index', [
        'users' => fn () => User::get()
    ]);
});
```

## Inertia v2 + React Forms

- Do not use `<input />`. When an input is required, use `<TextField><Input /></TextField>`. Review existing implementations of this component to understand the correct usage.
- For selects, combo boxes, or any other form controls, use the components available in `@/components/ui`. Do not create custom implementations unless explicitly instructed.

```tsx
import { Form } from '@inertiajs/react';
import { Fieldset, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { TextField } from '@/components/ui/text-field';
import { ErrorMessage } from '@/components/error-message';
import { Button } from '@/components/ui/button';

export default () => {
    return (
        <Form action="/users" method="post">
            {({ errors, processing }) => (
                <Fieldset>
                    <TextField name="email" autoComplete="username" autoFocus>
                        <Label>Email</Label>
                        <Input type="email" />
                        <ErrorMessage>{errors.email}</ErrorMessage>
                    </TextField>

                    <TextField name="password" autoComplete="current-password">
                        <Label>Password</Label>
                        <Input type="password" />
                        <ErrorMessage>{errors.password}</ErrorMessage>
                    </TextField>

                    <span className="mt-6 block">
                        <Button isDisabled={processing} type="submit">
                            Sign in
                        </Button>
                    </span>
                </Fieldset>
            )}
        </Form>
    );
};
```

## React 19

- Prefer named imports from React:
- Runtime: `import { useState, useRef, useId } from "react"`
- Types: `import type { Ref, ComponentPropsWithoutRef, ComponentPropsWithRef } from "react"`

## React 19 Refs

- Do not use `forwardRef`.
- Prefer React 19 ref-as-prop patterns:
- For intrinsic elements, accept `ref` via the component props and pass it through to the underlying element.
- For composed UI components, expose the underlying element ref using a `ref` prop (or a more specific prop like
  `inputRef`) and pass it down without `forwardRef`.
- Only use `useImperativeHandle` when you need to expose a custom imperative API, and still avoid `forwardRef`.

```tsx
interface FieldProps extends React.ComponentPropsWithoutRef<'div'> {
    inputRef?: React.Ref<HTMLInputElement>;
}

export function Field({ inputRef, ...props }: FieldProps) {
    return (
        <div {...props}>
            <input ref={inputRef} />
        </div>
    );
}
```

## Component And Function Declarations

- Always declare React components with `function`, not `const`.
- Do not write: `const Header = () => { ... }`
- Write: `function Header() { ... }`

- If a component is only used inside a single file and is not part of the module API:
- Do not export it.
- Declare it as `function ComponentName() { ... }`

- Exported functions must use function declarations.
- Do not write: `export const doThing = () => { ... }`
- Write: `export function doThing() { ... }`

```tsx
export function Page() {
    return (
        <div>
            <Header />
        </div>
    );
}

function Header() {
    return <div>Header</div>;
}
```

```ts
export function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}
```

## Type safety & Format

- You must run `npx tsc --noEmit && npx biome check --write && npx biome lint --fix` before finalizing changes to ensure
  your code matches the project's expected style.
- Do not run `npx biome lint` alone, always run both `check` and `lint` with the appropriate flags to fix any formatting
  issues.

## Types

- Prefer `interface` for defining object shapes, especially for component props and reusable domain models.
- Prefer `type` only when passing generics into functions (for example `usePage<T>()`), or when you need unions,
  intersections, or other composition that fits `type` better.

```tsx
import { usePage } from '@inertiajs/react';

type PageProps = {
    user: {
        id: number;
        name: string;
    };
};

export default function Page() {
    const { user } = usePage<PageProps>().props;
}
```
