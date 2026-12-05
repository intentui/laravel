import { Logo } from '@/components/logo';
import { Heading } from '@/components/ui/heading';
import { Link } from '@/components/ui/link';
import { Text } from '@/components/ui/text';
import { Toast } from '@/components/ui/toast';

interface GuestLayoutProps {
    children: React.ReactNode;
    title: string;
    description?: string;
}

export default function GuestLayout({
    children,
    title,
    description,
}: GuestLayoutProps) {
    return (
        <main className="bg-muted dark:bg-background flex min-h-dvh flex-col lg:p-2">
            <Toast />
            <div className="lg:ring-muted-foreground/20 dark:lg:bg-muted flex grow items-center justify-center p-6 lg:rounded-lg lg:bg-white lg:p-10 lg:shadow-xs lg:ring-1 dark:lg:ring-white/10">
                <div className="w-full max-w-sm">
                    <div className="flex justify-center">
                        <Link
                            href="/"
                            aria-label="Goto homepage"
                            className="mb-3 inline-block"
                        >
                            <Logo className="size-8" />
                        </Link>
                    </div>
                    <div className="flex flex-col gap-y-6">
                        <div className="space-y-1 text-center">
                            <Heading>{title}</Heading>
                            <Text>{description}</Text>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </main>
    );
}
