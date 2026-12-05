import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { CardHeader } from '@/components/ui/card';
import { FieldError, Fieldset, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { TextField } from '@/components/ui/text-field';
import SettingsLayout from '@/layouts/settings-layout';
import Layout from '@/layouts/sidebar-layout';
import { edit as profileEdit } from '@/routes/profile';
import { update } from '@/routes/user-password';

const breadcrumbs = [
    {
        title: 'Settings',
        href: profileEdit().url,
    },
    {
        title: 'Password',
    },
];

interface PasswordPageProps {
    hasPassword: boolean;
}

export default function Password({ hasPassword }: PasswordPageProps) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    setLayoutProps('app', { breadcrumbs });

    return (
        <>
            <Head title="Password settings" />
            <CardHeader
                className="mb-6"
                title={hasPassword ? 'Update password' : 'Create password'}
                description={
                    hasPassword
                        ? 'Ensure your account is using a long, random password to stay secure'
                        : 'You currently sign in with a provider. Create a password if you want to log in with email and password.'
                }
            />

            <Form
                {...update.form()}
                options={{
                    preserveScroll: true,
                }}
                resetOnError={[
                    'password',
                    'password_confirmation',
                    'current_password',
                ]}
                resetOnSuccess
                onError={(errors) => {
                    if (errors.password) {
                        passwordInput.current?.focus();
                    }

                    if (errors.current_password) {
                        currentPasswordInput.current?.focus();
                    }
                }}
                className="max-w-sm"
                noValidate
            >
                {({ errors, processing }) => (
                    <>
                        <Fieldset>
                            {hasPassword && (
                                <TextField
                                    name="current_password"
                                    className="mt-1 block w-full"
                                    isInvalid={Boolean(errors.current_password)}
                                    isRequired
                                >
                                    <Label>Current password</Label>

                                    <Input
                                        ref={
                                            currentPasswordInput as React.RefObject<HTMLInputElement>
                                        }
                                        type="password"
                                        placeholder="Current password"
                                    />

                                    <FieldError>
                                        {errors.current_password}
                                    </FieldError>
                                </TextField>
                            )}

                            <TextField
                                name="password"
                                autoComplete="new-password"
                                isInvalid={Boolean(errors.password)}
                                isRequired
                            >
                                <Label htmlFor="password">New password</Label>

                                <Input
                                    ref={
                                        passwordInput as React.RefObject<HTMLInputElement>
                                    }
                                    type="password"
                                    placeholder="New password"
                                />

                                <FieldError>{errors.password}</FieldError>
                            </TextField>

                            <TextField
                                name="password_confirmation"
                                autoComplete="new-password"
                                isInvalid={Boolean(
                                    errors.password_confirmation,
                                )}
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
                        </Fieldset>

                        <div className="mt-6">
                            <Button type="submit" isPending={processing}>
                                {hasPassword
                                    ? 'Save password'
                                    : 'Create password'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Password.layout = { app: Layout, settings: SettingsLayout };
