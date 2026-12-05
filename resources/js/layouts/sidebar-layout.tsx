import { usePage } from '@inertiajs/react';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarNav } from '@/components/app-sidebar-nav';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { BaseLayout } from '@/layouts/base-layout';

interface Props {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default function SidebarLayout({ children, breadcrumbs = [] }: Props) {
    const isOpen = usePage().props.sidebarOpen;
    return (
        <BaseLayout>
            <SidebarProvider
                defaultOpen={isOpen}
                className="[--layout-padding:--spacing(4)] sm:[--layout-padding:--spacing(6)]"
            >
                <AppSidebar collapsible="dock" />
                <SidebarInset>
                    <AppSidebarNav
                        className="sm:px-(--layout-padding) md:pt-4"
                        breadcrumbs={breadcrumbs}
                    />
                    <div className="flex flex-col gap-y-6 p-(--layout-padding)">
                        {children}
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </BaseLayout>
    );
}
