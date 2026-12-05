import { Form, Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FieldError, Fieldset, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Loader } from '@/components/ui/loader';
import { TextField } from '@/components/ui/text-field';
import GuestLayout from '@/layouts/guest-layout';
import { update } from '@/routes/password';

interface ResetPasswordProps {
    token: string;
    email: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    return (
        <>
            <Head title="Reset password" />

            <Form
                {...update.form()}
                transform={(data) => ({ ...data, token, email })}
                resetOnSuccess={['password', 'password_confirmation']}
                noValidate
            >
                {({ processing, errors }) => (
                    <Fieldset>
                        <TextField
                            name="email"
                            autoComplete="email"
                            isInvalid={Boolean(errors.email)}
                            isRequired
                        >
                            <Label htmlFor="email">Email</Label>
                            <Input type="email" value={email} readOnly />
                            <FieldError>{errors.email}</FieldError>
                        </TextField>

                        <TextField
                            name="password"
                            autoComplete="new-password"
                            isInvalid={Boolean(errors.password)}
                            isRequired
                        >
                            <Label>Password</Label>
                            <Input type="password" placeholder="Password" />
                            <FieldError>{errors.password}</FieldError>
                        </TextField>

                        <TextField
                            name="password_confirmation"
                            autoComplete="new-password"
                            isInvalid={Boolean(errors.password_confirmation)}
                            isRequired
                        >
                            <Label>Confirm password</Label>
                            <Input
                                type="password"
                                placeholder="Confirm password"
                            />
                            <FieldError>
                                {errors.password_confirmation}
                            </FieldError>
                        </TextField>

                        <Button
                            type="submit"
                            className="mt-4 w-full"
                            isPending={processing}
                        >
                            {processing && <Loader />}
                            Reset password
                        </Button>
                    </Fieldset>
                )}
            </Form>
        </>
    );
}

ResetPassword.layout = (page: React.ReactNode) => (
    <GuestLayout
        title="Reset password"
        description="Please enter your new password below"
        children={page}
    />
);
