import { EllipsisHorizontalIcon } from '@heroicons/react/16/solid';
import { ArrowPathIcon } from '@heroicons/react/20/solid';
import {
    BoltIcon,
    IdentificationIcon,
    NoSymbolIcon,
    PencilIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { Head, router, setLayoutProps } from '@inertiajs/react';
import { useState } from 'react';
import { AlertDialog } from '@/components/alert-dialog';
import { Paginate } from '@/components/paginate';
import {
    SectionActions,
    SectionHeader,
    SectionTitle,
} from '@/components/section-header';
import { Button, buttonStyles } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import {
    Menu,
    MenuItem,
    MenuLabel,
    MenuSeparator,
    MenuTrigger,
} from '@/components/ui/menu';
import { SearchField, SearchInput } from '@/components/ui/search-field';
import {
    Table,
    TableBody,
    TableCell,
    TableColumn,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Text } from '@/components/ui/text';
import { useFilter } from '@/hooks/use-filter';
import Layout from '@/layouts/sidebar-layout';
import { ban, create, destroy, edit, index, show, unban } from '@/routes/users';

const breadcrumbs = [
    {
        title: 'Users',
        href: index().url,
    },
];

interface Props {
    users: Paginated<User>;
    state: Record<string, string>;
}

const meta = {
    title: breadcrumbs[0].title,
};

export default function Index({ users, state }: Props) {
    const [open, setOpen] = useState(false);
    const [params, setParams] = useState<Props['state']>(state);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
    const [action, setAction] = useState<'delete' | 'ban' | 'restore' | null>(
        null,
    );

    setLayoutProps({ breadcrumbs });

    useFilter({
        route: index().url,
        values: params,
        only: ['users'],
    });

    return (
        <>
            <Head title={meta.title} />
            <SectionHeader>
                <div>
                    <SectionTitle>{meta.title}</SectionTitle>
                    <Text>
                        You have {users.meta.total} users in the application.
                        You can manage them here.
                    </Text>
                </div>
                <SectionActions>
                    <SearchField
                        className="w-fit"
                        value={params.search ?? ''}
                        onChange={(value) => {
                            setParams((prev) => ({ ...prev, search: value }));
                        }}
                    >
                        <SearchInput placeholder="Search users..." />
                    </SearchField>
                    <Link
                        className={buttonStyles({
                            intent: 'secondary',
                            className: 'min-w-32 sm:min-w-auto',
                        })}
                        href={create().url}
                    >
                        New user
                    </Link>
                </SectionActions>
            </SectionHeader>
            <Table
                bleed
                className="[--gutter:var(--layout-padding)]"
                aria-label={meta.title}
            >
                <TableHeader className="bg-muted border-t">
                    <TableColumn>#</TableColumn>
                    <TableColumn isRowHeader>Name</TableColumn>
                    <TableColumn>Email</TableColumn>
                    <TableColumn>Verified at</TableColumn>
                    <TableColumn>Created at</TableColumn>
                    <TableColumn>Updated at</TableColumn>
                    <TableColumn>Banned at</TableColumn>
                    <TableColumn className="from-muted sticky right-0 z-10 bg-linear-to-l from-60% text-end" />
                </TableHeader>
                <TableBody items={users.data}>
                    {(item) => (
                        <TableRow
                            onAction={() => router.get(show(item.id).url)}
                        >
                            <TableCell>{item.id}</TableCell>
                            <TableCell>
                                <div className="span flex items-center gap-x-2">
                                    {item.name}
                                    {item.banned_at && (
                                        <NoSymbolIcon className="text-danger-subtle-foreground size-4" />
                                    )}
                                </div>
                            </TableCell>
                            <TableCell>{item.email}</TableCell>
                            <TableCell>
                                {item.email_verified_at ?? '-'}
                            </TableCell>
                            <TableCell>{item.created_at ?? '-'}</TableCell>
                            <TableCell>{item.updated_at ?? '-'}</TableCell>
                            <TableCell>{item.banned_at ?? '-'}</TableCell>
                            <TableCell className="from-background sticky right-0 z-10 bg-linear-to-l from-60% text-end">
                                <MenuTrigger>
                                    <Button
                                        size="sq-sm"
                                        className="sm:h-7"
                                        intent="plain"
                                    >
                                        <EllipsisHorizontalIcon />
                                        <span
                                            aria-hidden
                                            className="bg-background absolute -right-1.5 size-full w-1"
                                        />
                                    </Button>
                                    <Menu
                                        placement="left top"
                                        className="min-w-42"
                                    >
                                        <MenuItem href={show(item.id).url}>
                                            <IdentificationIcon />
                                            <MenuLabel>Details</MenuLabel>
                                        </MenuItem>
                                        <MenuItem href={edit(item.id).url}>
                                            <PencilIcon />
                                            <MenuLabel>Edit</MenuLabel>
                                        </MenuItem>

                                        <MenuItem
                                            href={`/impersonate/take/${item.id}`}
                                        >
                                            <BoltIcon />
                                            <MenuLabel>Impersonate</MenuLabel>
                                        </MenuItem>
                                        <MenuSeparator />
                                        <MenuItem
                                            intent="warning"
                                            onAction={() => {
                                                setSelectedUserId(item.id);
                                                setAction(
                                                    item.banned_at
                                                        ? 'restore'
                                                        : 'ban',
                                                );
                                                setOpen(true);
                                            }}
                                        >
                                            {item.banned_at ? (
                                                <ArrowPathIcon />
                                            ) : (
                                                <NoSymbolIcon />
                                            )}
                                            <MenuLabel>
                                                {item.banned_at
                                                    ? 'Restore'
                                                    : 'Ban'}
                                            </MenuLabel>
                                        </MenuItem>

                                        <MenuItem
                                            intent="danger"
                                            onAction={() => {
                                                setSelectedUserId(item.id);
                                                setAction('delete');
                                                setOpen(true);
                                            }}
                                        >
                                            <TrashIcon />
                                            <MenuLabel>Delete</MenuLabel>
                                        </MenuItem>
                                    </Menu>
                                </MenuTrigger>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            <Paginate meta={users.meta} />
            {selectedUserId && action && (
                <AlertDialog
                    method={action === 'delete' ? 'delete' : 'patch'}
                    title={
                        action === 'delete'
                            ? 'Delete User'
                            : action === 'ban'
                              ? 'Ban User'
                              : 'Restore User'
                    }
                    description={
                        action === 'delete'
                            ? 'Are you sure you want to delete this user? This action cannot be undone.'
                            : action === 'ban'
                              ? 'Are you sure you want to ban this user? They will not be able to log in.'
                              : 'Are you sure you want to restore this user? They will be able to log in again.'
                    }
                    isOpen={open}
                    setOpen={setOpen}
                    url={
                        action === 'delete'
                            ? destroy(selectedUserId).url
                            : action === 'ban'
                              ? ban(selectedUserId).url
                              : unban(selectedUserId).url
                    }
                />
            )}
        </>
    );
}

Index.layout = Layout;
