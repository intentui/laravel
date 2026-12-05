import { Flash } from '@/components/flash';

export function BaseLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Flash />
            <main>{children}</main>
        </>
    );
}
