import { createInertiaApp } from '@inertiajs/react';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { initializeTheme } from '@/hooks/use-theme';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const appLocale = import.meta.env.VITE_APP_LOCALE || 'en';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    strictMode: true,
    progress: {
        color: '#4B5563',
    },
    withApp(app) {
        return <I18nProvider locale={appLocale}>{app}</I18nProvider>;
    },
});

initializeTheme();
