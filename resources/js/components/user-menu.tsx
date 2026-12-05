import {
    ArrowRightStartOnRectangleIcon,
    ChartPieIcon,
    Cog6ToothIcon,
} from '@heroicons/react/24/outline';
import { router, usePage } from '@inertiajs/react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    Menu,
    MenuHeader,
    MenuItem,
    MenuLabel,
    MenuSection,
    MenuSeparator,
    MenuTrigger,
} from '@/components/ui/menu';
import { Text } from '@/components/ui/text';
import { dashboard, logout } from '@/routes';
import profile from '@/routes/profile';

export function UserMenu() {
    const { auth } = usePage().props;
    return (
        <MenuTrigger>
            <Button intent="plain" aria-label="Open profile">
                <Avatar alt={auth.user.name} src={auth.user?.gravatar} />
            </Button>
            <Menu popover={{ placement: 'bottom end' }} className="min-w-56">
                <MenuSection>
                    <MenuHeader separator>
                        <span className="block">{auth.user.name}</span>
                        <Text className="font-normal">{auth.user.email}</Text>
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
    );
}
