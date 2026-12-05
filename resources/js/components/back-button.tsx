import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export function BackButton() {
    return (
        <Button
            onPress={() => window.history.back()}
            intent="secondary"
            size="sq-sm"
            isCircle
        >
            <ArrowLeftIcon />
        </Button>
    );
}
