import { router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { useDebounce } from 'use-debounce';

export function pickBy<T extends object>(
    object: T,
    predicate: (value: T[keyof T], key: keyof T) => boolean = (value) =>
        value !== undefined && value !== '',
): Partial<T> {
    return Object.keys(object).reduce((acc: Partial<T>, key: string) => {
        const typedKey = key as keyof T;
        if (predicate(object[typedKey], typedKey)) {
            acc[typedKey] = object[typedKey];
        }
        return acc;
    }, {});
}

interface Props {
    only: string[];
    values: Record<string, any>;
    route: string;
}

function shallowEqualExceptPage(
    a: Record<string, any>,
    b: Record<string, any>,
) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.delete('page');
    for (const k of keys) {
        if (a[k] !== b[k]) return false;
    }
    return true;
}

export function useFilter({ route, values, only }: Props) {
    const [debouncedValues] = useDebounce(values, 300);
    const prev = useRef<Record<string, any> | null>(null);
    const mounted = useRef(false);

    useEffect(() => {
        const next = pickBy(debouncedValues);
        if (!mounted.current) {
            mounted.current = true;
            prev.current = next;
            return;
        }
        if (prev.current && shallowEqualExceptPage(prev.current, next)) {
            return;
        }
        const filtersChanged = !shallowEqualExceptPage(
            prev.current ?? {},
            next,
        );
        const params = { ...next, ...(filtersChanged ? { page: 1 } : {}) };
        router.get(route, params, {
            only,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
        prev.current = next;
    }, [debouncedValues, route, only]);

    return { values };
}
