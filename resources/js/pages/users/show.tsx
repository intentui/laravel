import { Deferred, Head, setLayoutProps } from '@inertiajs/react';
import { Avatar } from '@/components/ui/avatar';
import {
    DescriptionDetails,
    DescriptionList,
    DescriptionTerm,
} from '@/components/ui/description-list';
import { Heading } from '@/components/ui/heading';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Table,
    TableBody,
    TableCell,
    TableColumn,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Text } from '@/components/ui/text';
import { useIsMobile } from '@/hooks/use-mobile';
import Layout from '@/layouts/sidebar-layout';
import { index, show } from '@/routes/users';

interface Props {
    user: User;
    sessions?: SessionInfo[];
}

export default function Index({ user, sessions }: Props) {
    const isMobile = useIsMobile();
    const breadcrumbs = [
        {
            title: 'Users',
            href: index().url,
        },
        {
            title: user.name,
            href: show(user.id).url,
        },
    ];

    setLayoutProps({ breadcrumbs });

    return (
        <>
            <Head title={user.name} />
            <div className="w-full space-y-8">
                <div className="max-w-3xl space-y-6">
                    <div>
                        <div className="flex items-start gap-x-3 sm:gap-x-6">
                            <Avatar
                                size={isMobile ? 'lg' : '2xl'}
                                src={user.gravatar}
                                alt={user.name}
                            />
                            <div className="min-w-0">
                                <Heading className="text-base/6 sm:text-lg/6">
                                    {user.name}
                                </Heading>
                                <Text className="truncate">{user.email}</Text>
                            </div>
                        </div>
                    </div>

                    <DescriptionList>
                        <DescriptionTerm>Name</DescriptionTerm>
                        <DescriptionDetails>{user.name}</DescriptionDetails>
                        <DescriptionTerm>Email</DescriptionTerm>
                        <DescriptionDetails>{user.email}</DescriptionDetails>
                        {user?.roles.length > 0 && (
                            <>
                                <DescriptionTerm>Roles</DescriptionTerm>
                                <DescriptionDetails>
                                    {user?.roles.length
                                        ? user.roles.join(', ')
                                        : '-'}
                                </DescriptionDetails>
                            </>
                        )}
                        <DescriptionTerm>Created at</DescriptionTerm>
                        <DescriptionDetails>
                            {user.created_at}
                        </DescriptionDetails>
                        <DescriptionTerm>Updated at</DescriptionTerm>
                        <DescriptionDetails>
                            {user.updated_at}
                        </DescriptionDetails>
                        {user.banned_at && (
                            <>
                                <DescriptionTerm>Banned at</DescriptionTerm>
                                <DescriptionDetails>
                                    {user.banned_at ?? '-'}{' '}
                                </DescriptionDetails>
                            </>
                        )}
                    </DescriptionList>
                </div>

                <div>
                    <Deferred
                        data="sessions"
                        fallback={<SessionTableSkeleton />}
                    >
                        <SessionsSection sessions={sessions ?? []} />
                    </Deferred>
                </div>
            </div>
        </>
    );
}

Index.layout = Layout;

function SessionsSection({ sessions }: { sessions: SessionInfo[] }) {
    return (
        <>
            <Heading className="mb-3" level={2}>
                Sessions
            </Heading>
            {sessions.length ? (
                <Table aria-label="User sessions">
                    <TableHeader>
                        <TableColumn>Browser</TableColumn>
                        <TableColumn>Device</TableColumn>
                        <TableColumn>IP address</TableColumn>
                        <TableColumn>Last active</TableColumn>
                    </TableHeader>
                    <TableBody items={sessions}>
                        {(session) => (
                            <TableRow>
                                <TableCell>{session.browser}</TableCell>
                                <TableCell>
                                    <div className="flex gap-1">
                                        <Text>{session.platform}</Text>
                                        <span className="mx-2">/</span>
                                        <span>{session.device}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {session.ip_address ?? '-'}
                                </TableCell>
                                <TableCell>{session.last_activity}</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            ) : (
                <Text>No sessions found.</Text>
            )}
        </>
    );
}

function SessionTableSkeleton() {
    return (
        <div className="space-y-3">
            <Heading className="mb-3" level={2}>
                Sessions
            </Heading>
            <div className="border-border space-y-2 rounded-xl border p-4">
                <Skeleton className="h-4 w-32" soft />
                <Skeleton className="h-10 w-full" soft />
                <Skeleton className="h-10 w-full" soft />
                <Skeleton className="h-10 w-full" soft />
            </div>
        </div>
    );
}
