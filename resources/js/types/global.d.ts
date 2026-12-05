import type { VisitOptions } from '@inertiajs/core';

declare module 'react-aria-components' {
    interface RouterConfig {
        routerOptions: VisitOptions;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: SharedData;
        layoutProps: {
            breadcrumbs: BreadcrumbItem[];
        };
        namedLayoutProps: {
            app: {
                breadcrumbs: BreadcrumbItem[];
            };
        };
        flashDataType: {
            toast?: {
                type: 'default' | 'info' | 'warning' | 'danger' | 'success';
                message: string;
            };
        };
    }
}
