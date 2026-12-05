import { Breadcrumbs, BreadcrumbsItem } from '@/components/ui/breadcrumbs';
import {
    SidebarNav,
    type SidebarNavProps,
    SidebarTrigger,
} from '@/components/ui/sidebar';
import { UserMenu } from '@/components/user-menu';

interface AppSidebarNavProps extends SidebarNavProps {
    breadcrumbs: BreadcrumbItem[];
}
export function AppSidebarNav({ breadcrumbs, ...props }: AppSidebarNavProps) {
    return (
        <SidebarNav {...props}>
            <SidebarTrigger className="mr-2 -ml-2 sm:-ml-2" />
            <Breadcrumbs>
                {breadcrumbs.map((item) => (
                    <BreadcrumbsItem key={item.title} href={item.href}>
                        {item.title}
                    </BreadcrumbsItem>
                ))}
            </Breadcrumbs>
            <div className="ml-auto md:hidden">
                <UserMenu />
            </div>
        </SidebarNav>
    );
}
