import { Link, usePage } from '@inertiajs/react';
import { twMerge } from 'tailwind-merge';
import { edit as changeAppearance } from '@/routes/appearance';
import { edit as editProfile } from '@/routes/profile';
import { show } from '@/routes/two-factor';
import { edit as editPassword } from '@/routes/user-password';

const menus = [
    { name: 'Profile', href: editProfile().url },
    { name: 'Password', href: editPassword().url },
    { name: 'Appearance', href: changeAppearance().url },
    { name: 'Two factor', href: show().url },
];

export default function SettingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { url } = usePage();
    return (
        <div className="flex flex-col gap-8 sm:gap-16 md:flex-row">
            <aside className="w-full shrink-0 md:w-48">
                <ul className="-mx-2 space-y-1">
                    {menus.map((item) => (
                        <li key={item.href}>
                            <Link
                                prefetch
                                className={twMerge(
                                    'block w-full rounded-lg px-2 py-1.5 sm:text-sm/6',
                                    url === item.href
                                        ? 'bg-accent text-accent-foreground'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                                href={item.href}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </aside>

            <div className="w-full min-w-0">{children}</div>
        </div>
    );
}
