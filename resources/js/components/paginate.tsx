import { twMerge } from 'tailwind-merge';
import {
    Pagination,
    PaginationFirst,
    PaginationGap,
    PaginationInfo,
    PaginationItem,
    PaginationLabel,
    PaginationLast,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
    PaginationSection,
    PaginationSpacer,
} from '@/components/ui/pagination';

interface Props {
    className?: string;
    hasAttributes?: boolean;
    meta: PaginationMeta;
}

export function Paginate({ className, hasAttributes = true, meta }: Props) {
    const hasMorePages = meta.current_page < meta.last_page;
    const hasPages = meta.current_page !== 1 || hasMorePages;

    const first = `${meta.path}?page=1`;
    const prev =
        meta.current_page > 1
            ? `${meta.path}?page=${meta.current_page - 1}`
            : null;
    const next =
        meta.current_page < meta.last_page
            ? `${meta.path}?page=${meta.current_page + 1}`
            : null;
    const last = `${meta.path}?page=${meta.last_page}`;

    return hasPages ? (
        <Pagination
            className={twMerge(
                'flex-col items-center md:flex-row md:justify-between',
                className,
            )}
        >
            <PaginationInfo>
                Showing <strong>{meta.from}</strong> to{' '}
                <strong>{meta.to}</strong> of <strong>{meta.total}</strong>{' '}
                results
            </PaginationInfo>
            {hasAttributes && <PaginationSpacer />}
            <PaginationList>
                <PaginationSection
                    aria-label="Pagination segment"
                    className="hidden md:flex"
                >
                    <PaginationFirst href="?page=1" />

                    {meta.links.map((item, i) => {
                        if (item.label === '...') {
                            return <PaginationGap key={i} />;
                        }

                        if (item.label === 'previous') {
                            return (
                                <PaginationPrevious
                                    key={i}
                                    href={item.url?.toString()}
                                />
                            );
                        }

                        if (item.label === 'next') {
                            return (
                                <PaginationNext
                                    key={i}
                                    href={item.url?.toString()}
                                />
                            );
                        }

                        return (
                            <PaginationItem
                                key={i}
                                href={item.url?.toString()}
                                isCurrent={item.active}
                            >
                                {item.label}
                            </PaginationItem>
                        );
                    })}

                    <PaginationLast href={`?page=${meta.last_page}`} />
                </PaginationSection>

                <PaginationSection className="md:hidden">
                    <PaginationFirst href={first} />
                    <PaginationPrevious href={prev ?? undefined} />
                    <PaginationSection className="rounded-(--section-radius) border px-3 *:min-w-4">
                        <PaginationLabel>{meta.current_page}</PaginationLabel>
                        <PaginationLabel>/</PaginationLabel>
                        <PaginationLabel className="text-muted-foreground">
                            {meta.total}
                        </PaginationLabel>
                    </PaginationSection>
                    <PaginationNext href={next ?? undefined} />
                    <PaginationLast href={last ?? undefined} />
                </PaginationSection>
            </PaginationList>
        </Pagination>
    ) : null;
}
