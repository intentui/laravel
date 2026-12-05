import { Form, Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Checkbox, CheckboxField } from '@/components/ui/checkbox';
import {
    Description,
    FieldError,
    Fieldset,
    Label,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Note } from '@/components/ui/note';
import { Text, TextLink } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import GuestLayout from '@/layouts/guest-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
}

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: LoginProps) {
    return (
        <div className="flex flex-col gap-y-6">
            <Head title="Log in" />
            {status && (
                <Note intent="info" className="items-center">
                    {status}
                </Note>
            )}
            <Form {...store.form()} resetOnSuccess={['password']} noValidate>
                {({ processing, errors }) => (
                    <>
                        <Fieldset>
                            <TextField
                                autoComplete="email"
                                name="email"
                                isInvalid={Boolean(errors.email)}
                                isRequired
                            >
                                <Label>Email address</Label>
                                <Input
                                    type="email"
                                    placeholder="you@domain.com"
                                />
                                <FieldError>{errors.email}</FieldError>
                            </TextField>

                            <TextField
                                autoComplete="new-password"
                                name="password"
                                isRequired
                                isInvalid={Boolean(errors.password)}
                            >
                                <div
                                    data-slot="label"
                                    className="flex items-center justify-between"
                                >
                                    <Label>Password</Label>
                                    {canResetPassword && (
                                        <TextLink
                                            className="text-sm/6"
                                            href={request().url}
                                        >
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>
                                <Input type="password" placeholder="Password" />
                                <FieldError>{errors.password}</FieldError>
                            </TextField>

                            <CheckboxField name="remember">
                                <Checkbox>Remember me</Checkbox>
                                <Description>
                                    Keep me logged in on this device for future
                                    visits.
                                </Description>
                            </CheckboxField>
                        </Fieldset>
                        <Button
                            type="submit"
                            className="mt-6 w-full"
                            isDisabled={processing}
                        >
                            Log in
                        </Button>
                        {canRegister && (
                            <Text className="mt-4 text-center">
                                Don't have an account?{' '}
                                <TextLink href={register().url}>
                                    Sign up
                                </TextLink>
                            </Text>
                        )}
                    </>
                )}
            </Form>
        </div>
    );
}

Login.layout = (page: React.ReactNode) => (
    <GuestLayout
        title="Sign in"
        description="Sign in to your account to continue to the dashboard."
        children={page}
    />
);
