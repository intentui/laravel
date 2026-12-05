import { Head, setLayoutProps } from '@inertiajs/react';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { CardHeader } from '@/components/ui/card';
import SettingsLayout from '@/layouts/settings-layout';
import Layout from '@/layouts/sidebar-layout';
import { edit } from '@/routes/profile';

const breadcrumbs = [
    {
        title: 'Settings',
        href: edit().url,
    },
    {
        title: 'Appearance',
    },
];

export default function Appearance() {
    setLayoutProps('app', { breadcrumbs });

    return (
        <div>
            <Head title="Appearance settings" />
            <div className="space-y-6">
                <CardHeader
                    title="Appearance settings"
                    description="Update your account's appearance settings"
                />
                <ThemeSwitcher />
            </div>
        </div>
    );
}

Appearance.layout = { app: Layout, settings: SettingsLayout };
