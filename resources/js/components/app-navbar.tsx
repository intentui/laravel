'use client';
import { usePage } from '@inertiajs/react';
import { Logo } from '@/components/logo';
import { buttonStyles } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import {
    Navbar,
    NavbarGap,
    NavbarMobile,
    type NavbarProps,
    NavbarSection,
    NavbarSpacer,
    NavbarStart,
    NavbarTrigger,
    NavbarItem as PrimitiveNavbarItem,
} from '@/components/ui/navbar';
import { Separator } from '@/components/ui/separator';
import { UserMenu } from '@/components/user-menu';
import { dashboard } from '@/routes';
import { index as usersIndex } from '@/routes/users';

export function AppNavbar(props: NavbarProps) {
    const { auth } = usePage().props;
    return (
        <>
            <Navbar {...props}>
                <NavbarStart>
                    <Link
                        className="flex items-center gap-x-2 font-medium"
                        aria-label="Goto documentation of Navbar"
                        href="/"
                    >
                        <Logo />
                        <span>
                            Intent{' '}
                            <span className="text-muted-foreground">UI</span>
                        </span>
                    </Link>
                </NavbarStart>
                <NavbarGap />
                <NavbarSection>
                    <NavbarItem href={dashboard().url}>Dashboard</NavbarItem>
                    {auth.user.is_admin && (
                        <NavbarItem href={usersIndex().url}>Users</NavbarItem>
                    )}
                </NavbarSection>
                <NavbarSpacer />
                <NavbarSection className="max-md:hidden">
                    <a
                        target="_blank"
                        href="https://design.intentui.com"
                        className={buttonStyles({
                            size: 'sm',
                            intent: 'plain',
                        })}
                        aria-label="Search for blocks"
                        rel="noopener"
                    >
                        <Logo />
                    </a>
                    <Separator
                        orientation="vertical"
                        className="mr-3 ml-1 h-5"
                    />
                    <UserMenu />
                </NavbarSection>
            </Navbar>
            <NavbarMobile>
                <NavbarTrigger />
                <NavbarSpacer />
                <UserMenu />
            </NavbarMobile>
        </>
    );
}

function NavbarItem(props: React.ComponentProps<typeof PrimitiveNavbarItem>) {
    const page = usePage();
    return (
        <PrimitiveNavbarItem
            isCurrent={page.url.startsWith(props.href as string)}
            {...props}
        />
    );
}
