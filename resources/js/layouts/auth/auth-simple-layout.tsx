import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 md:p-10 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-6">
                        <Link href={home()} className="flex flex-col items-center gap-3 font-medium group">
                            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg group-hover:shadow-xl transition-shadow">
                                <AppLogoIcon className="size-8 fill-current text-white" />
                            </div>
                            <div className="text-center">
                                <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wide">
                                    Star T&amp;T TRAVELS
                                </div>
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-3 text-center">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
                            <p className="text-center text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-xs">{description}</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
