import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ChevronDown, CircleHelp, Mail, Plane } from 'lucide-react';
import { useState } from 'react';

interface Faq {
    id: number;
    question: string;
    answer: string;
    order: number;
}

interface FaqPageProps extends SharedData {
    faqs: Faq[];
}

export default function FaqPage() {
    const { auth, faqs } = usePage<FaqPageProps>().props;
    const [openFaqId, setOpenFaqId] = useState<number | null>(null);

    const toggleFaq = (id: number) => {
        setOpenFaqId(openFaqId === id ? null : id);
    };

    return (
        <>
            <Head title="FAQs - Star T&amp;T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <nav className="sticky top-0 z-50 border-b border-gray-200/50 bg-white/95 backdrop-blur-sm shadow-sm dark:border-gray-700/50 dark:bg-gray-900/95">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-20 items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Plane className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                <span className="text-xl font-bold text-gray-900 dark:text-white">Star T&amp;T</span>
                            </div>
                            <div className="hidden md:flex items-center space-x-8">
                                <Link 
                                    href="/"
                                    className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                                >
                                    Home
                                </Link>
                                <Link 
                                    href="/faq"
                                    className="text-blue-600 font-medium dark:text-blue-400"
                                >
                                    FAQs
                                </Link>
                                <Link 
                                    href="/contact-us"
                                    className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                                >
                                    Contact Us
                                </Link>
                                {auth.user && (
                                    <>
                                        {auth.user.role === 'customer' ? (
                                            <>
                                                <Link 
                                                    href="/customer/dashboard"
                                                    className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                                                >
                                                    My Dashboard
                                                </Link>
                                                <Link 
                                                    href="/customer/bookings"
                                                    className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                                                >
                                                    My Bookings
                                                </Link>
                                            </>
                                        ) : (
                                            <Link 
                                                href="/dashboard"
                                                className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                                            >
                                                Dashboard
                                            </Link>
                                        )}
                                    </>
                                )}
                            </div>
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <>
                                        <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900">
                                                <span className="text-blue-600 font-medium dark:text-blue-400">
                                                    {auth.user?.name?.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <span className="font-medium">{auth.user?.name}</span>
                                        </div>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="text-sm text-red-600 hover:text-red-700 transition-colors dark:text-red-400 dark:hover:text-red-300"
                                        >
                                            Logout
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="text-sm text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-16 sm:py-20">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6">
                                <CircleHelp className="h-8 w-8 text-white" />
                            </div>
                            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                                Frequently Asked Questions
                            </h1>
                            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
                                Find answers to common questions about our tours, bookings, and services.
                            </p>
                        </div>
                    </div>
                </section>

                {/* FAQ Content */}
                <section className="py-16">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                        {faqs.length > 0 ? (
                            <div className="space-y-4">
                                {faqs.map((faq) => (
                                    <div
                                        key={faq.id}
                                        className="overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-lg dark:bg-gray-800"
                                    >
                                        <button
                                            onClick={() => toggleFaq(faq.id)}
                                            className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                                        >
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-8">
                                                {faq.question}
                                            </h3>
                                            <ChevronDown
                                                className={`h-5 w-5 text-gray-500 transition-transform dark:text-gray-400 ${
                                                    openFaqId === faq.id ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </button>
                                        {openFaqId === faq.id && (
                                            <div className="border-t border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900">
                                                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-lg bg-white py-16 text-center shadow-md dark:bg-gray-800">
                                <CircleHelp className="mx-auto h-16 w-16 text-gray-400" />
                                <h3 className="mt-6 text-xl font-medium text-gray-900 dark:text-white">No FAQs available</h3>
                                <p className="mt-4 text-gray-500 dark:text-gray-400">
                                    Check back soon for frequently asked questions.
                                </p>
                            </div>
                        )}

                        {/* Contact Section */}
                        <div className="mt-16 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center shadow-lg">
                            <Mail className="mx-auto h-12 w-12 text-white" />
                            <h2 className="mt-4 text-2xl font-bold text-white">Still have questions?</h2>
                            <p className="mt-2 text-blue-100">
                                Can't find the answer you're looking for? Please contact our support team.
                            </p>
                            <div className="mt-6">
                                <Link
                                    href="/contact-us"
                                    className="inline-flex items-center rounded-md bg-white px-6 py-3 text-base font-semibold text-blue-600 shadow-sm hover:bg-blue-50 transition-colors"
                                >
                                    Contact Support
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 dark:bg-black">
                    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Plane className="h-6 w-6 text-blue-400" />
                                <span className="text-lg font-bold text-white">Star T&amp;T Travels</span>
                            </div>
                            <p className="text-sm text-gray-400">© 2025 Star T&amp;T Travels. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
