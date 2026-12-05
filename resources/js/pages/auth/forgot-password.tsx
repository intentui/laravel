import { Form, Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FieldError, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Loader } from '@/components/ui/loader';
import { Note } from '@/components/ui/note';
import { Text, TextLink } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import GuestLayout from '@/layouts/guest-layout';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <>
            <Head title="Forgot password" />

            {status && (
                <Note intent="success" className="mb-4 items-center">
                    {status}
                </Note>
            )}

            <div className="space-y-4">
                <Form {...email.form()} noValidate>
                    {({ processing, errors }) => (
                        <>
                            <TextField
                                name="email"
                                autoComplete="off"

                                isInvalid={Boolean(errors.email)}
                                isRequired
                            >
                                <Label>Email address</Label>
                                <Input
                                    type="email"
                                    placeholder="email@example.com"
                                />
                                <FieldError>{errors.email}</FieldError>
                            </TextField>

                            <Button
                                className="mt-4 w-full"
                                type="submit"
                                isPending={processing}
                            >
                                {processing && <Loader />}
                                Email password reset link
                            </Button>
                        </>
                    )}
                </Form>

                <Text>
                    Or, return to <TextLink href={login().url}>log in</TextLink>
                </Text>
            </div>
        </>
    );
}

ForgotPassword.layout = (page: React.ReactNode) => (
    <GuestLayout
        title="Forgot password"
        description="Forgot your password? No problem. Just let us know your email address and we will email you a password reset link."
        children={page}
    />
);
