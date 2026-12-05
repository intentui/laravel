import { Form, Head } from '@inertiajs/react';
import { Button, buttonStyles } from '@/components/ui/button';
import { FieldError, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Link } from '@/components/ui/link';
import { TextField } from '@/components/ui/text-field';
import GuestLayout from '@/layouts/guest-layout';
import { store } from '@/routes/password/confirm';
import { edit } from '@/routes/profile';

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Confirm password" />
            <Form {...store.form()} resetOnSuccess={['password']} noValidate>
                {({ processing, errors }) => (
                    <div className="space-y-4">
                        <TextField
                            name="password"
                            autoComplete="current-password"

                            isInvalid={Boolean(errors.password)}
                            isRequired
                        >
                            <Label htmlFor="password">Password</Label>
                            <Input type="password" placeholder="Password" />
                            <FieldError>{errors.password}</FieldError>
                        </TextField>

                        <div className="flex justify-end gap-x-2">
                            <Link
                                href={edit().url}
                                className={buttonStyles({ intent: 'plain' })}
                            >
                                Cancel
                            </Link>
                            <Button type="submit" isPending={processing}>
                                Confirm password
                            </Button>
                        </div>
                    </div>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = (page: React.ReactNode) => (
    <GuestLayout
        title="Confirm your password"
        description="This is a secure area of the application. Please confirm your password before continuing."
        children={page}
    />
);
