import { ArrowPathIcon } from '@heroicons/react/20/solid';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { Form } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { twJoin } from 'tailwind-merge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Toggle } from '@/components/ui/toggle';
import { regenerateRecoveryCodes } from '@/routes/two-factor';
import AlertError from './alert-error';

interface TwoFactorRecoveryCodesProps {
    recoveryCodesList: string[];
    fetchRecoveryCodes: () => Promise<void>;
    errors: string[];
}

export default function TwoFactorRecoveryCodes({
    recoveryCodesList,
    fetchRecoveryCodes,
    errors,
}: TwoFactorRecoveryCodesProps) {
    const [codesAreVisible, setCodesAreVisible] = useState<boolean>(false);
    const codesSectionRef = useRef<HTMLDivElement | null>(null);
    const canRegenerateCodes = recoveryCodesList.length > 0 && codesAreVisible;

    const toggleCodesVisibility = useCallback(async () => {
        if (!codesAreVisible && !recoveryCodesList.length) {
            await fetchRecoveryCodes();
        }

        setCodesAreVisible(!codesAreVisible);

        if (!codesAreVisible) {
            setTimeout(() => {
                codesSectionRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                });
            });
        }
    }, [codesAreVisible, recoveryCodesList.length, fetchRecoveryCodes]);

    useEffect(() => {
        if (!recoveryCodesList.length) {
            void fetchRecoveryCodes();
        }
    }, [recoveryCodesList.length, fetchRecoveryCodes]);

    const RecoveryCodeIconComponent = codesAreVisible ? EyeSlashIcon : EyeIcon;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex gap-3">2FA recovery codes</CardTitle>
                <CardDescription>
                    Recovery codes let you regain access if you lose your 2FA
                    device. Store them in a secure password manager.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Toggle
                    onPress={toggleCodesVisibility}
                    className="w-fit"
                    aria-expanded={codesAreVisible}
                    aria-controls="recovery-codes-section"
                >
                    <RecoveryCodeIconComponent
                        className="size-4"
                        aria-hidden="true"
                    />
                    {codesAreVisible ? 'Hide' : 'View'} recovery codes
                </Toggle>
                <div
                    id="recovery-codes-section"
                    className={twJoin(
                        'relative overflow-hidden transition-all duration-300',
                        codesAreVisible
                            ? 'h-auto opacity-100'
                            : 'h-0 opacity-0',
                    )}
                    aria-hidden={!codesAreVisible}
                >
                    <div className="mt-3 space-y-3">
                        {errors?.length ? (
                            <AlertError errors={errors} />
                        ) : (
                            <>
                                <div
                                    ref={codesSectionRef}
                                    className="bg-muted grid gap-1 rounded-lg border p-4 font-mono text-sm"
                                    role="list"
                                    aria-label="Recovery codes"
                                >
                                    {recoveryCodesList.length ? (
                                        <>
                                            {recoveryCodesList.map(
                                                (code, index) => (
                                                    <div
                                                        key={index}
                                                        role="listitem"
                                                        className="select-text"
                                                    >
                                                        {code}
                                                    </div>
                                                ),
                                            )}
                                            {canRegenerateCodes && (
                                                <div className="-mx-6 mt-2 border-t px-6 pt-4">
                                                    <Form
                                                        {...regenerateRecoveryCodes.form()}
                                                        options={{
                                                            preserveScroll: true,
                                                        }}
                                                        onSuccess={
                                                            fetchRecoveryCodes
                                                        }
                                                    >
                                                        {({ processing }) => (
                                                            <Button
                                                                intent="secondary"
                                                                type="submit"
                                                                isPending={
                                                                    processing
                                                                }
                                                                aria-describedby="regenerate-warning"
                                                            >
                                                                <ArrowPathIcon />{' '}
                                                                Regenerate codes
                                                            </Button>
                                                        )}
                                                    </Form>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <div className="flex flex-col gap-y-2">
                                            <div className="sr-only">
                                                Loading recovery codes
                                            </div>
                                            {Array.from(
                                                { length: 8 },
                                                (_, index) => (
                                                    <Skeleton
                                                        key={index}
                                                        className="h-3 w-1/5"
                                                        aria-hidden="true"
                                                    />
                                                ),
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="text-muted-foreground text-xs select-none">
                                    <p id="regenerate-warning">
                                        Each recovery code can be used once to
                                        access your account and will be removed
                                        after use. If you need more, click{' '}
                                        <span className="font-bold">
                                            regenerate codes
                                        </span>{' '}
                                        above.
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
