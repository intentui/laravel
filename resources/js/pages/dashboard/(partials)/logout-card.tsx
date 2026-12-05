import { Link, router, usePage } from '@inertiajs/react';
import { Button, buttonStyles } from '@/components/ui/button';
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Strong } from '@/components/ui/text';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';

export function LogoutCard() {
    const { auth } = usePage().props;
    return (
        <div className="max-w-xl">
            <Card>
                <CardHeader>
                    <CardTitle>Hey {auth.user.name}</CardTitle>
                    <CardDescription>
                        You are currently logged in as{' '}
                        <Strong className="text-foreground">
                            {auth.user.email}
                        </Strong>
                        .
                    </CardDescription>
                </CardHeader>
                <CardFooter className="grid gap-2 sm:flex">
                    <Link
                        href={edit().url}
                        className={buttonStyles({ intent: 'secondary' })}
                    >
                        Go to profile settings
                    </Link>
                    <Button
                        onPress={() => {
                            router.post(logout().url);
                        }}
                        intent="plain"
                    >
                        Log out
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
