import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useState } from 'react';
import TwoFactorRecoveryCodes from '@/components/two-factor-recovery-codes';
import { TwoFactorSetupModal } from '@/components/two-factor-setup-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CardHeader } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';
import SettingsLayout from '@/layouts/settings-layout';
import Layout from '@/layouts/sidebar-layout';
import { edit } from '@/routes/profile';
import { disable, enable } from '@/routes/two-factor';

interface TwoFactorProps {
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
}

const breadcrumbs = [
    {
        title: 'Settings',
        href: edit().url,
    },
    {
        title: 'Two factor',
    },
];
export default function TwoFactor({
    requiresConfirmation = false,
    twoFactorEnabled = false,
}: TwoFactorProps) {
    const {
        qrCodeSvg,
        hasSetupData,
        manualSetupKey,
        clearSetupData,
        fetchSetupData,
        recoveryCodesList,
        fetchRecoveryCodes,
        errors,
    } = useTwoFactorAuth();
    const [showSetupModal, setShowSetupModal] = useState<boolean>(false);

    setLayoutProps('app', { breadcrumbs });

    return (
        <>
            <Head title="Two-Factor Authentication" />
            <div className="space-y-6">
                <CardHeader
                    title="Two-Factor Authentication"
                    description="Manage your two-factor authentication settings"
                />
                {twoFactorEnabled ? (
                    <div className="flex max-w-xl flex-col items-start justify-start space-y-4">
                        <Badge intent="info">Enabled</Badge>
                        <Text>
                            With two-factor authentication enabled, you will be
                            prompted for a secure, random pin during login,
                            which you can retrieve from the TOTP-supported
                            application on your phone.
                        </Text>

                        <TwoFactorRecoveryCodes
                            recoveryCodesList={recoveryCodesList}
                            fetchRecoveryCodes={fetchRecoveryCodes}
                            errors={errors}
                        />

                        <div className="relative inline">
                            <Form {...disable.form()}>
                                {({ processing }) => (
                                    <Button
                                        intent="danger"
                                        type="submit"
                                        isPending={processing}
                                    >
                                        Disable 2FA
                                    </Button>
                                )}
                            </Form>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-start justify-start space-y-4">
                        <Badge intent="danger">Disabled</Badge>
                        <Text>
                            When you enable two-factor authentication, you will
                            be prompted for a secure pin during login. This pin
                            can be retrieved from a TOTP-supported application
                            on your phone.
                        </Text>

                        <div>
                            {hasSetupData ? (
                                <Button onClick={() => setShowSetupModal(true)}>
                                    <ShieldCheckIcon />
                                    Continue setup
                                </Button>
                            ) : (
                                <Form
                                    {...enable.form()}
                                    onSuccess={() => setShowSetupModal(true)}
                                >
                                    {({ processing }) => (
                                        <Button
                                            type="submit"
                                            isPending={processing}
                                        >
                                            <ShieldCheckIcon />
                                            Enable 2FA
                                        </Button>
                                    )}
                                </Form>
                            )}
                        </div>
                    </div>
                )}

                <TwoFactorSetupModal
                    isOpen={showSetupModal}
                    onClose={() => setShowSetupModal(false)}
                    requiresConfirmation={requiresConfirmation}
                    twoFactorEnabled={twoFactorEnabled}
                    qrCodeSvg={qrCodeSvg}
                    manualSetupKey={manualSetupKey}
                    clearSetupData={clearSetupData}
                    fetchSetupData={fetchSetupData}
                    errors={errors}
                />
            </div>
        </>
    );
}

TwoFactor.layout = { app: Layout, settings: SettingsLayout };
