import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { Note } from '@/components/ui/note';
import { Toast } from '@/components/ui/toast';

let cleanup: null | (() => void) = null;

export function Flash() {
    useEffect(() => {
        if (!cleanup) {
            cleanup = router.on('flash', (event) => {
                const flash = (
                    event as CustomEvent<{
                        flash: { toast?: { type?: string; message?: string } };
                    }>
                ).detail.flash.toast;
                if (!flash?.message) return;
                toast.custom(() => (
                    <Note intent={(flash.type ?? 'success') as any}>
                        {flash.message}
                    </Note>
                ));
            });
        }

        return () => {
            cleanup?.();
            cleanup = null;
        };
    }, []);

    return <Toast position="top-center" duration={5000} />;
}
