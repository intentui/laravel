<laravel-boost-guidelines>
=== .ai/globals rules ===

## Comments

Never add any comments in the code unless explicitly asked to do so.

=== .ai/inertia-react rules ===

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

=== .ai/laravel-php rules ===

## PHP

- When a callback contains only a single expression, always use an arrow function. Do not use a `function` declaration for one line callbacks.

```php
$numbers = [1, 2, 3, 4];

$doubled = array_map(fn ($n) => $n * 2, $numbers);
```

## Eloquent

[//]: # '- Never use `$fillable` and `$guarded` field, We run `Model::unguarded()` application-wide.'

=== .ai/registry rules ===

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

=== .ai/tests rules ===

## UI-Only Changes

- If a change only updates frontend UI implementation, styling, or client-side component usage and does not alter PHP behavior, routes, validation, controllers, models, or database logic, do not add or update PHP tests for that change.
- For UI-only changes, verify with frontend-focused checks such as `npx tsc --noEmit`, `npx biome check --write`, and `npx biome lint --fix`.

=== foundation rules ===

# Laravel Boost Guidelines

The Laravel Boost guidelines are specifically curated by Laravel maintainers for this application. These guidelines should be followed closely to ensure the best experience when building Laravel applications.

## Foundational Context

This application is a Laravel application running on PHP 8.4. You are an expert with the Laravel ecosystem. Always use the APIs that match the installed major version of each package — do not assume a version.

Before relying on a package's API, confirm its installed version:

- PHP packages: run `composer show --direct` to list direct dependencies with versions, or `composer show <vendor/package>` for a single package.
- JS packages: check `package.json` for the installed versions.

## Skills Activation

This project has domain-specific skills available in `**/skills/**`. You MUST activate the relevant skill whenever you work in that domain—don't wait until you're stuck.

## Conventions

- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling files for the correct structure, approach, and naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts

- Do not create verification scripts or tinker when tests cover that functionality and prove they work. Unit and feature tests are more important.

## Application Structure & Architecture

- Stick to existing directory structure; don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling

- If the user doesn't see a frontend change reflected in the UI, it could mean they need to run `npm run build`, `npm run dev`, or `composer run dev`. Ask them.

## Documentation Files

- You must only create documentation files if explicitly requested by the user.

## Replies

- Be concise in your explanations - focus on what's important rather than explaining obvious details.

=== boost rules ===

# Laravel Boost

## Tools

- Laravel Boost is an MCP server with tools designed specifically for this application. Prefer Boost tools over manual alternatives like shell commands or file reads.
- Use `database-query` to run read-only queries against the database instead of writing raw SQL in tinker.
- Use `database-schema` to inspect table structure before writing migrations or models.
- Use `get-absolute-url` to resolve the correct scheme, domain, and port for project URLs. Always use this before sharing a URL with the user.
- Use `browser-logs` to read browser logs, errors, and exceptions. Only recent logs are useful, ignore old entries.

## Searching Documentation (IMPORTANT)

- Use `search-docs` before changes that depend on Laravel ecosystem APIs, behavior, configuration, or version-specific syntax. Skip it for copy-only edits and other changes where package documentation is irrelevant. Reuse sufficient results already in context instead of searching again.
- Pass a `packages` array to scope results when you know which packages are relevant.
- Use multiple broad, topic-based queries: `['rate limiting', 'routing rate limiting', 'routing']`. Expect the most relevant results first.
- Do not add package names to queries because package info is already shared. Use `test resource table`, not `filament 4 test resource table`.

### Search Syntax

1. Use words for auto-stemmed AND logic: `rate limit` matches both "rate" AND "limit".
2. Use `"quoted phrases"` for exact position matching: `"infinite scroll"` requires adjacent words in order.
3. Combine words and phrases for mixed queries: `middleware "rate limit"`.
4. Use multiple queries for OR logic: `queries=["authentication", "middleware"]`.

## Project Rules

- This project contains committed, area-grouped rules in `.ai/rules` when that directory exists (settled decisions, non-obvious traps, standing constraints). Framework and package guidelines that only apply to specific paths (testing, frontend, components) also live there, under `.ai/rules/boost` — this is not just recorded decisions, it is load-bearing guidance you have not seen inline. Before you enter plan mode or create/edit any file, you MUST first: open @.ai/rules/index.md (it maps file globs to rule files), read every rule file whose globs cover the path(s) in scope, and run `grep -rin 'keyword' .ai/rules` to catch what a path match alone misses. Do not write code until you have read and are following every matching rule. If `.ai/rules` does not exist, continue without it.
- Record durable rules with `record-rule` so the next agent or teammate inherits them instead of working them out again. Pass a `glob` (e.g. `app/Http/Controllers/**`), a short `title`, and a few-line `note`. Always use `record-rule`, never your native memory or notes tool — native memory is personal and session-scoped; only `.ai/rules` is shared with the team and persists in the repo.

## Artisan

- Run Artisan commands directly via the command line (e.g., `php artisan route:list`). Use `php artisan list` to discover available commands and `php artisan [command] --help` to check parameters.
- Inspect routes with `php artisan route:list`. Filter with: `--method=GET`, `--name=users`, `--path=api`, `--except-vendor`, `--only-vendor`.
- Read configuration values using dot notation: `php artisan config:show app.name`, `php artisan config:show database.default`. Or read config files directly from the `config/` directory.

## Tinker

- Execute PHP in app context for debugging and testing code. Do not create models without user approval, prefer tests with factories instead. Prefer existing Artisan commands over custom tinker code.
- Always use single quotes to prevent shell expansion: `php artisan tinker --execute 'Your::code();'`
    - Double quotes for PHP strings inside: `php artisan tinker --execute 'User::where("active", true)->count();'`

=== php rules ===

# PHP

- Always use curly braces for control structures, even for single-line bodies.
- Use PHP 8 constructor property promotion: `public function __construct(public GitHub $github) { }`. Do not leave empty zero-parameter `__construct()` methods unless the constructor is private.
- Use explicit return type declarations and type hints for all method parameters: `function isAccessible(User $user, ?string $path = null): bool`
- Follow existing application Enum naming conventions.
- Prefer PHPDoc blocks over inline comments. Only add inline comments for exceptionally complex logic.
- Use array shape type definitions in PHPDoc blocks.

=== deployments rules ===

# Deployment

- Laravel can be deployed using [Laravel Cloud](https://cloud.laravel.com/), which is the fastest way to deploy and scale production Laravel applications.

=== tests rules ===

# Test Enforcement

- Test every code change by adding or updating a test.
- Run the affected tests and ensure they pass.
- Test the changed behavior and its important failure modes, but do not add tests beyond them.
- Read the `testing-best-practices` skill before writing tests.

=== inertia-laravel/core rules ===

# Inertia

- Inertia creates fully client-side rendered SPAs without modern SPA complexity, leveraging existing server-side patterns.
- Components live in `resources/js/pages` (unless specified in `vite.config.js`). Use `Inertia::render()` for server-side routing instead of Blade views.
- ALWAYS use `search-docs` tool for version-specific Inertia documentation and updated code examples.
- IMPORTANT: Activate `inertia-react-development` when working with Inertia client-side patterns.

# Inertia v3

- Use all Inertia features from v1, v2, and v3. Check the documentation before making changes to ensure the correct approach.
- New v3 features: standalone HTTP requests (`useHttp` hook), optimistic updates with automatic rollback, layout props (`useLayoutProps` hook), instant visits, simplified SSR via `@inertiajs/vite` plugin, custom exception handling for error pages.
- Carried over from v2: deferred props, infinite scroll, merging props, polling, prefetching, once props, flash data.
- When using deferred props, add an empty state with a pulsing or animated skeleton.
- Axios has been removed. Use the built-in XHR client with interceptors, or install Axios separately if needed.
- `Inertia::lazy()` / `LazyProp` has been removed. Use `Inertia::optional()` instead.
- Prop types (`Inertia::optional()`, `Inertia::defer()`, `Inertia::merge()`) work inside nested arrays with dot-notation paths.
- SSR works automatically in Vite dev mode with `@inertiajs/vite` - no separate Node.js server needed during development.
- Event renames: `invalid` is now `httpException`, `exception` is now `networkError`.
- `router.cancel()` replaced by `router.cancelAll()`.
- The `future` configuration namespace has been removed - all v2 future options are now always enabled.

=== laravel/core rules ===

# Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list available Artisan commands using `php artisan list` and check their parameters with `php artisan [command] --help`.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the correct `--options` to ensure correct behavior.

### Model Creation

- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other things, using `php artisan make:model --help` to check the available options.

## APIs & Eloquent Resources

- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you should follow existing application convention.

## URL Generation

- When generating links to other pages, prefer named routes and the `route()` function.

## Testing

- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit` to create a unit test. Most tests should be feature tests.

## Vite Error

- If you receive an "Illuminate\Foundation\ViteException: Unable to locate file in Vite manifest" error, you can run `npm run build` or ask the user to run `npm run dev` or `composer run dev`.

=== wayfinder/core rules ===

# Laravel Wayfinder

Use Wayfinder to generate TypeScript functions for Laravel routes. Import from `@/actions/` (controllers) or `@/routes/` (named routes).

=== pint/core rules ===

# Laravel Pint Code Formatter

- If you have modified any PHP files, you must run `vendor/bin/pint --dirty --format agent` before finalizing changes to ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test --format agent`, simply run `vendor/bin/pint --format agent` to fix any formatting issues.

=== pest/core rules ===

# Pest

- This project uses Pest. Create tests with `php artisan make:test --pest {name}`.
- Do not include the test suite directory in `{name}`. Use `SomeFeatureTest`, not `Feature/SomeFeatureTest`.
- Read the `testing-best-practices` skill for guidance on coverage, naming, structure, dependency isolation, and review.
- Do not delete tests or test files without approval. They are part of the application.

## Running Tests

- Run the narrowest set of tests that covers the change. Pass a file path or `--filter=testName` to `php artisan test --compact`.
- Rerun a test after each change to it.
- Run `vendor/bin/pest` to call the test runner directly. It accepts the same file path and `--filter=testName` arguments.
- After the feature tests pass, ask the user to run the complete suite with `php artisan test --compact`.

=== inertia-react/core rules ===

# Inertia + React

- IMPORTANT: Activate `inertia-react-development` when working with Inertia React client-side patterns.

</laravel-boost-guidelines>
