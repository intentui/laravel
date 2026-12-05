'use client';

import {
    ArrowRightStartOnRectangleIcon,
    ChartPieIcon,
    ChevronUpDownIcon,
    Cog6ToothIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';
import { router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { twJoin, twMerge } from 'tailwind-merge';
import { Logo } from '@/components/logo';
import { Avatar } from '@/components/ui/avatar';
import { Button as PrimitiveButton } from 'react-aria-components/Button';
import { Link } from '@/components/ui/link';
import {
    Menu,
    MenuHeader,
    MenuItem,
    MenuLabel,
    MenuSection,
    MenuSeparator,
    MenuTrigger,
} from '@/components/ui/menu';
import {
    SidebarItem as PrimitiveSidebarItem,
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarLabel,
    SidebarRail,
    SidebarSection,
    SidebarSectionGroup,
    useSidebar,
} from '@/components/ui/sidebar';
import { Strong, Text } from '@/components/ui/text';
import { dashboard, logout } from '@/routes';
import profile from '@/routes/profile';
import { index as usersIndex } from '@/routes/users';

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
    const { state, setIsOpenOnMobile, isMobile } = useSidebar();
    const { auth } = usePage().props;
    const url = usePage().url;
    useEffect(() => {
        setIsOpenOnMobile(false);
    }, [url]);
    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <Link
                    href="/"
                    className={twMerge(
                        state === 'collapsed' && 'pt-2',
                        'flex gap-x-2 text-sm/6 font-medium',
                    )}
                >
                    <Logo className="size-6" />
                    {state === 'expanded' && (
                        <Strong className="text-base">
                            Intent{' '}
                            <span className="text-muted-foreground">UI</span>
                        </Strong>
                    )}
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarSectionGroup>
                    <SidebarSection>
                        <SidebarItem tooltip="Dashboard" href={dashboard().url}>
                            <ChartPieIcon />
                            <SidebarLabel>Dashboard</SidebarLabel>
                        </SidebarItem>
                        {auth.user.is_admin && (
                            <SidebarItem
                                tooltip="Users"
                                href={usersIndex().url}
                            >
                                <UsersIcon />
                                <SidebarLabel>Users</SidebarLabel>
                            </SidebarItem>
                        )}
                    </SidebarSection>
                </SidebarSectionGroup>
            </SidebarContent>

            {!isMobile && (
                <SidebarFooter className="flex flex-row justify-between gap-4 group-data-[state=collapsed]:flex-col">
                    <MenuTrigger>
                        <PrimitiveButton
                            className="flex w-full items-center justify-between text-left"
                            aria-label="Profile"
                        >
                            <div className="flex items-center gap-x-2">
                                <Avatar
                                    className={twJoin([
                                        'group-data-[state=collapsed]:[--avatar-size:--spacing(6)]',
                                        '[--avatar-size:--spacing(8)]',
                                    ])}
                                    isSquare
                                    src={auth.user.gravatar}
                                />

                                <div className="text-sm in-data-[collapsible=dock]:hidden">
                                    <SidebarLabel>
                                        {auth.user.name}
                                    </SidebarLabel>
                                    <Text>{auth.user.email}</Text>
                                </div>
                            </div>
                            {state !== 'collapsed' && (
                                <ChevronUpDownIcon
                                    data-slot="chevron"
                                    className="size-4"
                                />
                            )}
                        </PrimitiveButton>
                        <Menu
                            className="min-w-(--trigger-width) in-data-[collapsible=collapsed]:min-w-56"
                            placement="bottom right"
                        >
                            <MenuSection>
                                <MenuHeader separator>
                                    <span className="block">
                                        {auth.user.name}
                                    </span>
                                    <Text className="font-normal">
                                        {auth.user.email}
                                    </Text>
                                </MenuHeader>
                            </MenuSection>
                            <MenuItem href={dashboard().url}>
                                <ChartPieIcon />
                                <MenuLabel>Dashboard</MenuLabel>
                            </MenuItem>
                            <MenuItem href={profile.edit().url}>
                                <Cog6ToothIcon />
                                <MenuLabel>Settings</MenuLabel>
                            </MenuItem>
                            <MenuSeparator />
                            <MenuItem
                                onAction={() => {
                                    router.post(logout().url);
                                }}
                            >
                                <ArrowRightStartOnRectangleIcon />
                                <MenuLabel>Log out</MenuLabel>
                            </MenuItem>
                        </Menu>
                    </MenuTrigger>
                </SidebarFooter>
            )}
            <SidebarRail />
        </Sidebar>
    );
}

function SidebarItem(props: React.ComponentProps<typeof PrimitiveSidebarItem>) {
    const page = usePage();

    return (
        <PrimitiveSidebarItem
            isCurrent={page.url.startsWith(props.href as string)}
            {...props}
        />
    );
}
