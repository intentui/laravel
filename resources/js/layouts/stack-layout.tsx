import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { AppNavbar } from '@/components/app-navbar';
import { Impersonating } from '@/components/impersonating';
import { NavbarInset, NavbarProvider } from '@/components/ui/navbar';
import { BaseLayout } from '@/layouts/base-layout';

interface Props {
    children: React.ReactNode;
}

export default function StackLayout({ children }: Props) {
    const [open, setOpen] = useState(false);
    const url = usePage().url;
    useEffect(() => {
        setOpen(false);
    }, [url]);
    return (
        <BaseLayout>
            <NavbarProvider onOpenChange={setOpen} isOpen={open}>
                <AppNavbar intent="inset" />
                <NavbarInset>
                    <div className="flex flex-col gap-y-6 p-(--layout-padding)">
                        {children}
                    </div>
                </NavbarInset>
            </NavbarProvider>
            <Impersonating />
        </BaseLayout>
    );
}
