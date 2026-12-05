import { Form, Head } from '@inertiajs/react';
import { Button, buttonStyles } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { Loader } from '@/components/ui/loader';
import { Note } from '@/components/ui/note';
import GuestLayout from '@/layouts/guest-layout';
import { logout } from '@/routes';
import { send } from '@/routes/verification';

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <>
            <Head title="Email verification" />

            {status === 'verification-link-sent' && (
                <Note intent="success">
                    A new verification link has been sent to the email address
                    you provided during registration.
                </Note>
            )}

            <Form {...send.form()} className="space-y-6 text-center">
                {({ processing }) => (
                    <div className="flex items-center justify-between">
                        <Link
                            className={buttonStyles({ intent: 'secondary' })}
                            href={logout().url}
                        >
                            Log out
                        </Link>
                        <Button isPending={processing} type="submit">
                            {processing && <Loader />}
                            Resend verification email
                        </Button>
                    </div>
                )}
            </Form>
        </>
    );
}

VerifyEmail.layout = (page: React.ReactNode) => (
    <GuestLayout
        title="Verify email"
        description="Please verify your email address by clicking on the link we just emailed to you."
        children={page}
    />
);
