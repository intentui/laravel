import { Form } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FieldError, Fieldset, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Text, TextLink } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import GuestLayout from '@/layouts/guest-layout';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    return (
        <>
            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                noValidate
            >
                {({ processing, errors }) => (
                    <>
                        <Fieldset>
                            <TextField
                                autoComplete="name"
                                name="name"

                                isInvalid={Boolean(errors.name)}
                                isRequired
                            >
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Full name"
                                />
                                <FieldError>{errors.name}</FieldError>
                            </TextField>

                            <TextField
                                autoComplete="email"
                                name="email"
                                isInvalid={Boolean(errors.email)}
                                isRequired
                            >
                                <Label htmlFor="email">Email address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="email@example.com"
                                />
                                <FieldError>{errors.email}</FieldError>
                            </TextField>

                            <TextField
                                autoComplete="new-password"
                                name="password"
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
                        <Button
                            type="submit"
                            className="mt-6 w-full"
                            isPending={processing}
                        >
                            Create account
                        </Button>
                        <Text className="mt-4 text-center">
                            Already have an account?{' '}
                            <TextLink href={login().url}>Log in</TextLink>
                        </Text>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = (page: React.ReactNode) => (
    <GuestLayout
        title="Sign in"
        description="Sign in to your account to continue to the dashboard."
        children={page}
    />
);
