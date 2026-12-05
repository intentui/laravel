## PHP

- When a callback contains only a single expression, always use an arrow function. Do not use a `function` declaration for one line callbacks.

```php
$numbers = [1, 2, 3, 4];

$doubled = array_map(fn ($n) => $n * 2, $numbers);
```

## Eloquent

[//]: # '- Never use `$fillable` and `$guarded` field, We run `Model::unguarded()` application-wide.'
