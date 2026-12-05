import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FieldError, Fieldset, Label, Legend } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Loader } from '@/components/ui/loader';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import Layout from '@/layouts/sidebar-layout';
import { index } from '@/routes/users';

interface UserFormData {
    id?: number;
    name?: string;
    email?: string;
    roles: number[];
}

interface UserFormProps {
    user: UserFormData;
    page_meta: PageMeta;
    roles: { id: number; name: string }[];
}

export default function UserForm({ page_meta, user, roles }: UserFormProps) {
    const breadcrumbs = [
        {
            title: 'Users',
            href: index().url,
        },
        {
            title: page_meta.title,
        },
    ];

    setLayoutProps({ breadcrumbs });

    return (
        <>
            <Head title={page_meta.title} />
            <Form
                action={page_meta.action}
                method={page_meta.method}
                className="max-w-md"
                noValidate
            >
                {({ processing, errors }) => (
                    <>
                        <Fieldset>
                            <Legend>{page_meta.title}</Legend>
                            <Text>{page_meta.description}</Text>
                            <TextField
                                name="name"

                                defaultValue={user?.name}
                                isInvalid={Boolean(errors.name)}
                                isRequired
                            >
                                <Label>Name</Label>
                                <Input placeholder="Kurt Cobain" />
                                <FieldError>{errors.name}</FieldError>
                            </TextField>
                            <TextField
                                isInvalid={Boolean(errors.email)}
                                isRequired
                                name="email"
                                defaultValue={user?.email}
                            >
                                <Label>Email</Label>
                                <Input
                                    type="email"
                                    placeholder="someone@domain.com"
                                />
                                <FieldError>{errors.email}</FieldError>
                            </TextField>
                            <Select
                                placeholder="Select roles"
                                name="roles[]"
                                selectionMode="multiple"
                                defaultValue={user.roles}
                            >
                                <Label>Role</Label>
                                <SelectTrigger />
                                <SelectContent items={roles}>
                                    {(item) => (
                                        <SelectItem id={item.id}>
                                            {item.name}
                                        </SelectItem>
                                    )}
                                </SelectContent>
                            </Select>
                            <div
                                data-slot="control"
                                className="grid grid-cols-1 gap-6 md:grid-cols-2"
                            >
                                <TextField
                                    autoComplete="new-password"
                                    name="password"
                                    isInvalid={Boolean(errors.password)}
                                    isRequired
                                >
                                    <Label>Password</Label>
                                    <Input
                                        type="password"
                                        placeholder="Password"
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
                            </div>
                        </Fieldset>
                        <Button
                            type="submit"
                            className="mt-6"
                            isPending={processing}
                        >
                            {processing && <Loader />}
                            Save
                        </Button>
                    </>
                )}
            </Form>
        </>
    );
}

UserForm.layout = Layout;
