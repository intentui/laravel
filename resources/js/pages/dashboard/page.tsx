import { Head, setLayoutProps } from '@inertiajs/react';
import Layout from '@/layouts/sidebar-layout';
import { LogoutCard } from '@/pages/dashboard/(partials)/logout-card';
import { dashboard } from '@/routes';

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Page() {
    setLayoutProps({ breadcrumbs });

    return (
        <>
            <Head title="Dashboard" />
            <LogoutCard />
        </>
    );
}

Page.layout = Layout;
