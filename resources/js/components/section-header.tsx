import { twMerge } from 'tailwind-merge';
import { Heading } from '@/components/ui/heading';

export function SectionHeader({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            className={twMerge(
                'flex flex-col justify-between gap-3 md:flex-row md:items-end',
                className,
            )}
            {...props}
        />
    );
}

export function SectionActions({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            className={twMerge('flex items-end gap-2 self-end', className)}
            {...props}
        />
    );
}

export function SectionTitle({
    level = 1,
    ...props
}: React.ComponentProps<typeof Heading>) {
    return <Heading level={level} {...props} />;
}
