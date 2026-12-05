import { Avatar } from '@/components/ui/avatar';
import { Heading } from '@/components/ui/heading';
import { Strong, Text, TextLink } from '@/components/ui/text';
import { Link } from '@/components/ui/link';
import { buttonStyles } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
import sky from '../../images/sky.webp';
import laravel from '../../images/laravel.svg';
import intentui from '../../images/intentui.svg';

const docs = 'https://laravel.com/php/docs';

export default function Welcome({
    laravelVersion,
    auth,
}: {
    laravelVersion: string;
    auth: Auth;
}) {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
            <Terrain />
            <div className="relative flex h-full w-full max-w-3xl flex-1 flex-col items-center justify-between gap-y-16 px-16 py-32 sm:items-start">
                <Strong className="text-2xl font-medium">
                    Intent <span className="text-muted-foreground">UI</span>
                </Strong>
                <div className="max-w-sm">
                    <Heading className="tracking-tight sm:text-4xl/14">
                        To get started, edit the <code>welcome.tsx</code> file.
                    </Heading>
                    <Text className="mt-6 sm:text-lg/8">
                        Looking for a head start? Explore our{' '}
                        <TextLink
                            href="https://design.intentui.com/blocks"
                            target="_blank"
                        >
                            blocks
                        </TextLink>{' '}
                        and{' '}
                        <TextLink
                            href="https://design.intentui.com/templates"
                            target="_blank"
                        >
                            templates
                        </TextLink>{' '}
                        for ready-made components and complete layouts.
                    </Text>
                </div>

                <div className="mt-6 flex gap-x-2">
                    <Link
                        className={buttonStyles({ size: 'lg', isCircle: true })}
                        href="https://design.intentui.com"
                        target="_blank"
                    >
                        <Avatar
                            src={intentui}
                            className="outline-hidden"
                            isSquare
                            size="xs"
                        />
                        Design.
                    </Link>
                    <Link
                        className={buttonStyles({
                            size: 'lg',
                            intent: 'outline',
                            className: 'bg-background',
                            isCircle: true,
                        })}
                        href={docs}
                        target="_blank"
                    >
                        <Avatar
                            src={laravel}
                            className="outline-hidden"
                            isSquare
                            size="xs"
                        />
                        Documentation
                    </Link>
                </div>
                <footer className="absolute inset-x-0 bottom-6 left-16">
                    <Text>
                        {auth.user ? (
                            <TextLink href="/dashboard">Dashboard</TextLink>
                        ) : (
                            <TextLink href="/login">Login</TextLink>
                        )}{' '}
                        | Laravel PHP {laravelVersion}
                    </Text>
                </footer>
            </div>
        </div>
    );
}

/** Draws the WebGPU terrain, keeping the sky image for browsers without WebGPU. */
function Terrain() {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [rendering, setRendering] = useState(false);

    useEffect(() => {
        let stop: (() => void) | undefined;
        let cancelled = false;

        import('../welcome/terrain')
            .then(({ renderTerrain }) => {
                if (cancelled || !canvas.current) return;
                return renderTerrain(canvas.current);
            })
            .then((dispose) => {
                if (!dispose) return;
                if (cancelled) return dispose();
                stop = dispose;
                setRendering(true);
            })
            .catch(() => undefined);

        return () => {
            cancelled = true;
            stop?.();
        };
    }, []);

    return (
        <>
            {!rendering && (
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat opacity-20"
                    style={{ backgroundImage: `url(${sky})` }}
                />
            )}
            <canvas
                ref={canvas}
                aria-hidden
                className="pointer-events-none absolute inset-0 size-full"
            />
        </>
    );
}
