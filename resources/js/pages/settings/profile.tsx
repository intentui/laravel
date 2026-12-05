import { Form, Head, setLayoutProps, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogBody,
    DialogClose,
    DialogFooter,
    DialogHeader,
} from '@/components/ui/dialog';
import { FieldError, Fieldset, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Note } from '@/components/ui/note';
import { Text, TextLink } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import SettingsLayout from '@/layouts/settings-layout';
import Layout from '@/layouts/sidebar-layout';
import { destroy, edit, update } from '@/routes/profile';
import { send } from '@/routes/verification';

const breadcrumbs = [
    {
        title: 'Settings',
        href: edit().url,
    },
    {
        title: 'Profile',
    },
];

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<SharedData>().props;
    const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
    const deletePasswordInputRef = useRef<HTMLInputElement>(null);

    setLayoutProps('app', { breadcrumbs });

    const handleDeleteModalChange = (open: boolean) => {
        if (!open && deletePasswordInputRef.current) {
            deletePasswordInputRef.current.value = '';
        }

        setShowDeleteAccountModal(open);
    };

    useEffect(() => {
        if (showDeleteAccountModal) {
            deletePasswordInputRef.current?.focus();
        }
    }, [showDeleteAccountModal]);

    return (
        <>
            <Head title="Profile settings" />
            <div className="space-y-6">
                <CardHeader>
                    <CardTitle>Profile information</CardTitle>
                    <CardDescription>
                        Update your account's profile information and email
                        address.
                    </CardDescription>
                </CardHeader>

                <Form
                    {...update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    noValidate
                >
                    {({ processing, errors }) => (
                        <>
                            <Fieldset className="max-w-sm">
                                <TextField
                                    defaultValue={auth.user.name}
                                    name="name"
                                    autoComplete="name"
                                    isInvalid={Boolean(errors.name)}
                                    isRequired
                                >
                                    <Label>Name</Label>

                                    <Input />

                                    <FieldError>{errors.name}</FieldError>
                                </TextField>

                                <TextField
                                    name="email"
                                    defaultValue={auth.user.email}
                                    isInvalid={Boolean(errors.email)}
                                    isRequired
                                >
                                    <Label>Email address</Label>

                                    <Input
                                        type="email"
                                        autoComplete="username"
                                        placeholder="Email address"
                                    />
                                    <FieldError>{errors.email}</FieldError>
                                </TextField>

                                {mustVerifyEmail &&
                                    auth.user.email_verified_at === null && (
                                        <div>
                                            <Text className="-mt-4">
                                                Your email address is
                                                unverified.{' '}
                                                <TextLink href={send().url}>
                                                    Click here to resend the
                                                    verification email.
                                                </TextLink>
                                            </Text>

                                            {status ===
                                                'verification-link-sent' && (
                                                <Text className="text-success-subtle-foreground mt-2 font-medium">
                                                    A new verification link has
                                                    been sent to your email
                                                    address.
                                                </Text>
                                            )}
                                        </div>
                                    )}
                            </Fieldset>

                            <Button
                                type="submit"
                                className="mt-6"
                                isPending={processing}
                            >
                                Save
                            </Button>
                        </>
                    )}
                </Form>

                <Note intent="danger" className="max-w-2xl">
                    <CardHeader
                        title="Delete account"
                        description="Once your account is deleted, all of its resources and data will be permanently removed.
            Please enter your password to confirm you would like to permanently delete your account."
                    />
                    <div className="mt-4">
                        <Button
                            intent="danger"
                            type="button"
                            onPress={() => setShowDeleteAccountModal(true)}
                        >
                            Delete account
                        </Button>
                    </div>
                </Note>
            </div>

            {showDeleteAccountModal && (
                <Dialog
                    isOpen={showDeleteAccountModal}
                    onOpenChange={handleDeleteModalChange}
                    size="sm"
                >
                    <DialogHeader
                        title="Confirm account deletion"
                        description="Enter your password to permanently delete your account."
                    />
                    <Form
                        {...destroy.form()}
                        className="flex flex-col gap-y-6"
                        onError={(errors) => {
                            if (errors.password) {
                                deletePasswordInputRef.current?.focus();
                            }
                        }}
                        noValidate
                    >
                        {({ errors, processing }) => (
                            <>
                                <DialogBody className="space-y-4">
                                    <Text className="text-sm">
                                        This action cannot be undone. Please
                                        confirm your password to continue.
                                    </Text>

                                    <TextField
                                        name="password"
                                        autoComplete="current-password"
                                        isInvalid={Boolean(errors.password)}
                                        isRequired
                                    >
                                        <Label>Password</Label>

                                        <Input
                                            type="password"
                                            placeholder="Password"
                                            ref={
                                                deletePasswordInputRef as React.RefObject<HTMLInputElement>
                                            }
                                        />

                                        <FieldError>
                                            {errors.password}
                                        </FieldError>
                                    </TextField>
                                </DialogBody>
                                <DialogFooter>
                                    <DialogClose type="button" intent="plain">
                                        Cancel
                                    </DialogClose>
                                    <Button
                                        intent="danger"
                                        type="submit"
                                        isPending={processing}
                                    >
                                        Delete account
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </Form>
                </Dialog>
            )}
        </>
    );
}

Profile.layout = { app: Layout, settings: SettingsLayout };
