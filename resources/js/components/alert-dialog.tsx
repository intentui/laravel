import { Form } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogFooter,
    DialogHeader,
} from '@/components/ui/dialog';

interface Props {
    title: string;
    description: string;
    submitLabel?: string;
    isOpen: boolean;
    setOpen: (isOpen: boolean) => void;
    url: string;
    method: 'post' | 'delete' | 'put' | 'patch';
}

export function AlertDialog({
    method,
    submitLabel = 'Delete',
    setOpen,
    ...props
}: Props) {
    return (
        <Dialog onOpenChange={setOpen} isOpen={props.isOpen}>
            <DialogHeader title={props.title} description={props.description} />
            <DialogFooter>
                <DialogClose>Cancel</DialogClose>
                <Form
                    method={method}
                    onSuccess={() => setOpen(false)}
                    options={{
                        preserveScroll: true,
                    }}
                    action={props.url}
                    className="sm*:w-auto *:w-full"
                >
                    {({ processing }) => (
                        <Button
                            type="submit"
                            intent="danger"
                            isPending={processing}
                        >
                            {submitLabel}
                        </Button>
                    )}
                </Form>
            </DialogFooter>
        </Dialog>
    );
}
