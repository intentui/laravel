import { CheckIcon } from '@heroicons/react/20/solid';
import { Square2StackIcon } from '@heroicons/react/24/outline';
import { Form } from '@inertiajs/react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FieldErrorContext } from 'react-aria-components';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { FieldError } from '@/components/ui/field';
import { Input, InputGroup } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPControl,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { Loader } from '@/components/ui/loader';
import { ShowMore } from '@/components/ui/show-more';
import { TextField } from '@/components/ui/text-field';
import { useClipboard } from '@/hooks/use-clipboard';
import { OTP_MAX_LENGTH } from '@/hooks/use-two-factor-auth';
import { confirm } from '@/routes/two-factor';
import AlertError from './alert-error';

interface TwoFactorSetupStepProps {
    qrCodeSvg: string | null;
    manualSetupKey: string | null;
    buttonText: string;
    onNextStep: () => void;
    errors: string[];
}

function TwoFactorSetupStep({
    qrCodeSvg,
    manualSetupKey,
    buttonText,
    onNextStep,
    errors,
}: TwoFactorSetupStepProps) {
    const [copiedText, copy] = useClipboard();
    const IconComponent =
        copiedText === manualSetupKey ? CheckIcon : Square2StackIcon;

    return (
        <>
            {errors?.length ? (
                <AlertError errors={errors} />
            ) : (
                <div className="space-y-6">
                    {qrCodeSvg ? (
                        <span
                            className="mx-auto block size-48 rounded border bg-white p-4 shadow-xs *:size-40"
                            dangerouslySetInnerHTML={{ __html: qrCodeSvg }}
                        />
                    ) : (
                        <Loader />
                    )}

                    <Button className="w-full" onClick={onNextStep}>
                        {buttonText}
                    </Button>

                    <ShowMore as="text" text="or, enter the code manually" />

                    <div className="mt-6 w-full">
                        {!manualSetupKey ? (
                            <div className="flex w-full items-center justify-center p-6">
                                <Loader />
                            </div>
                        ) : (
                            <TextField defaultValue={manualSetupKey} isReadOnly>
                                <InputGroup>
                                    <Input />
                                    <Button
                                        intent="secondary"
                                        onPress={() => copy(manualSetupKey)}
                                    >
                                        <IconComponent />
                                    </Button>
                                </InputGroup>
                            </TextField>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

interface TwoFactorVerificationStepProps {
    onClose: () => void;
    onBack: () => void;
}

function TwoFactorVerificationStep({
    onClose,
    onBack,
}: TwoFactorVerificationStepProps) {
    const [code, setCode] = useState<string>('');
    const pinInputContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setTimeout(() => {
            pinInputContainerRef.current?.querySelector('input')?.focus();
        }, 0);
    }, []);

    return (
        <Form
            {...confirm.form()}
            onSuccess={() => onClose()}
            resetOnError
            resetOnSuccess
            noValidate
        >
            {({
                processing,
                errors,
            }: {
                processing: boolean;
                errors?: { confirmTwoFactorAuthentication?: { code?: string } };
            }) => (
                <>
                    <div
                        ref={pinInputContainerRef}
                        className="flex flex-col gap-2"
                    >
                        <div className="flex justify-center">
                            <InputOTP
                                id="otp"
                                name="code"
                                maxLength={OTP_MAX_LENGTH}
                                onChange={setCode}
                                disabled={processing}
                                pattern={REGEXP_ONLY_DIGITS}
                            >
                                <InputOTPControl>
                                    <InputOTPGroup className="mx-auto">
                                        {Array.from(
                                            { length: OTP_MAX_LENGTH },
                                            (_, index) => (
                                                <InputOTPSlot
                                                    key={index}
                                                    index={index}
                                                />
                                            ),
                                        )}
                                    </InputOTPGroup>
                                </InputOTPControl>
                                <FieldErrorContext.Provider
                                    value={{
                                        isInvalid: Boolean(
                                            errors
                                                ?.confirmTwoFactorAuthentication
                                                ?.code,
                                        ),
                                        validationErrors: errors
                                            ?.confirmTwoFactorAuthentication
                                            ?.code
                                            ? [
                                                  errors
                                                      .confirmTwoFactorAuthentication
                                                      .code,
                                              ]
                                            : [],
                                        validationDetails: {} as ValidityState,
                                    }}
                                >
                                    <FieldError className="text-center" />
                                </FieldErrorContext.Provider>
                            </InputOTP>
                        </div>

                        <div className="flex justify-center gap-2">
                            <Button
                                type="button"
                                intent="outline"
                                onClick={onBack}
                                isPending={processing}
                            >
                                Back
                            </Button>
                            <Button
                                type="submit"
                                isPending={
                                    processing || code.length < OTP_MAX_LENGTH
                                }
                            >
                                Confirm
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </Form>
    );
}

interface TwoFactorSetupModalProps {
    isOpen: boolean;
    onClose: () => void;
    requiresConfirmation: boolean;
    twoFactorEnabled: boolean;
    qrCodeSvg: string | null;
    manualSetupKey: string | null;
    clearSetupData: () => void;
    fetchSetupData: () => Promise<void>;
    errors: string[];
}

export function TwoFactorSetupModal({
    isOpen,
    onClose,
    requiresConfirmation,
    twoFactorEnabled,
    qrCodeSvg,
    manualSetupKey,
    clearSetupData,
    fetchSetupData,
    errors,
}: TwoFactorSetupModalProps) {
    const [showVerificationStep, setShowVerificationStep] =
        useState<boolean>(false);

    const modalConfig = useMemo<{
        title: string;
        description: string;
        buttonText: string;
    }>(() => {
        if (twoFactorEnabled) {
            return {
                title: 'Two-Factor Authentication Enabled',
                description:
                    'Two-factor authentication is now enabled. Scan the QR code or enter the setup key in your authenticator app.',
                buttonText: 'Close',
            };
        }

        if (showVerificationStep) {
            return {
                title: 'Verify authentication code',
                description:
                    'Enter the 6-digit code from your authenticator app',
                buttonText: 'Continue',
            };
        }

        return {
            title: 'Enable Two-Factor Authentication',
            description:
                'To finish enabling two-factor authentication, scan the QR code or enter the setup key in your authenticator app',
            buttonText: 'Continue',
        };
    }, [twoFactorEnabled, showVerificationStep]);

    const handleModalNextStep = useCallback(() => {
        if (requiresConfirmation) {
            setShowVerificationStep(true);
            return;
        }

        clearSetupData();
        onClose();
    }, [requiresConfirmation, clearSetupData, onClose]);

    const resetModalState = useCallback(() => {
        setShowVerificationStep(false);

        if (twoFactorEnabled) {
            clearSetupData();
        }
    }, [twoFactorEnabled, clearSetupData]);

    useEffect(() => {
        if (isOpen && !qrCodeSvg) {
            void fetchSetupData();
        }
    }, [isOpen, qrCodeSvg, fetchSetupData]);

    const handleClose = useCallback(() => {
        resetModalState();
        onClose();
    }, [onClose, resetModalState]);

    return (
        <DialogTrigger
            isOpen={isOpen}
            onOpenChange={(open) => !open && handleClose()}
        >
            <Dialog size="sm">
                <DialogHeader className="text-center">
                    <DialogTitle>{modalConfig.title}</DialogTitle>
                    <DialogDescription>
                        {modalConfig.description}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="w-full justify-center *:w-full">
                    {showVerificationStep ? (
                        <TwoFactorVerificationStep
                            onClose={onClose}
                            onBack={() => setShowVerificationStep(false)}
                        />
                    ) : (
                        <TwoFactorSetupStep
                            qrCodeSvg={qrCodeSvg}
                            manualSetupKey={manualSetupKey}
                            buttonText={modalConfig.buttonText}
                            onNextStep={handleModalNextStep}
                            errors={errors}
                        />
                    )}
                </DialogFooter>
            </Dialog>
        </DialogTrigger>
    );
}
