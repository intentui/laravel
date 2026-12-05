import { Form, Head } from '@inertiajs/react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { useMemo, useState } from 'react';
import { FieldErrorContext } from 'react-aria-components';
import { Button } from '@/components/ui/button';
import { FieldError, Label } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { Text, TextLink } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { OTP_MAX_LENGTH } from '@/hooks/use-two-factor-auth';
import GuestLayout from '@/layouts/guest-layout';
import { store } from '@/routes/two-factor/login';

export default function TwoFactorChallenge() {
    const [showRecoveryInput, setShowRecoveryInput] = useState<boolean>(false);
    const [code, setCode] = useState<string>('');

    const authConfigContent = useMemo<{
        title: string;
        description: string;
        toggleText: string;
    }>(() => {
        if (showRecoveryInput) {
            return {
                title: 'Recovery Code',
                description:
                    'Please confirm access to your account by entering one of your emergency recovery codes.',
                toggleText: 'login using an authentication code',
            };
        }

        return {
            title: 'Authentication Code',
            description:
                'Enter the authentication code provided by your authenticator application.',
            toggleText: 'login using a recovery code',
        };
    }, [showRecoveryInput]);

    const toggleRecoveryMode = (clearErrors: () => void): void => {
        setShowRecoveryInput(!showRecoveryInput);
        clearErrors();
        setCode('');
    };

    return (
        <GuestLayout
            title={authConfigContent.title}
            description={authConfigContent.description}
        >
            <div className="mx-auto max-w-xs space-y-6">
                <Head title="Two-Factor Authentication" />
                <Form
                    {...store.form()}
                    className="space-y-4"
                    resetOnError
                    resetOnSuccess={!showRecoveryInput}
                    noValidate
                >
                    {({ errors, processing, clearErrors }) => (
                        <>
                            {showRecoveryInput ? (
                                <TextField
                                    name="recovery_code"
                                    isInvalid={Boolean(errors.recovery_code)}
                                    isRequired
                                >
                                    <Label className="sr-only">
                                        Recovery code
                                    </Label>
                                    <Input
                                        name="recovery_code"
                                        type="text"
                                        placeholder="Enter recovery code"

                                        required
                                        aria-invalid={Boolean(
                                            errors.recovery_code,
                                        )}
                                    />
                                    <FieldError>
                                        {errors.recovery_code}
                                    </FieldError>
                                </TextField>
                            ) : (
                                <div className="flex w-full items-center justify-center">
                                    <InputOTP
                                        name="code"
                                        maxLength={OTP_MAX_LENGTH}
                                        value={code}
                                        onChange={(value) => setCode(value)}
                                        disabled={processing}
                                        pattern={REGEXP_ONLY_DIGITS}
                                    >
                                        <InputOTPGroup>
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
                                        <FieldErrorContext.Provider
                                            value={{
                                                isInvalid: Boolean(errors.code),
                                                validationErrors: errors.code
                                                    ? [errors.code]
                                                    : [],
                                                validationDetails:
                                                    {} as ValidityState,
                                            }}
                                        >
                                            <FieldError className="text-center" />
                                        </FieldErrorContext.Provider>
                                    </InputOTP>
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full"
                                isPending={processing}
                            >
                                Continue
                            </Button>

                            <Text className="text-center">
                                or you can{' '}
                                <TextLink
                                    className="cursor-pointer"
                                    onPress={() =>
                                        toggleRecoveryMode(clearErrors)
                                    }
                                >
                                    {authConfigContent.toggleText}
                                </TextLink>
                            </Text>
                        </>
                    )}
                </Form>
            </div>
        </GuestLayout>
    );
}
