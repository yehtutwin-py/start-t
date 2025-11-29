import { type SharedData } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Mail, Plane, Send } from 'lucide-react';
import { FormEventHandler } from 'react';

export default function ContactUsPage() {
    const { auth } = usePage<SharedData>().props;
    const flash = usePage().props.flash as { success?: string };

    const { data, setData, post, processing, errors } = useForm({
        name: auth.user?.name || '',
        email: auth.user?.email || '',
        subject: '',
        message: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/contact-us');
    };

    return (
        <>
            <Head title="Contact Us - Star T&amp;T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <nav className="sticky top-0 z-50 border-b border-gray-200/50 bg-white/95 shadow-sm backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-900/95">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-20 items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Plane className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                <span className="text-xl font-bold text-gray-900 dark:text-white">Star T&amp;T</span>
                            </div>
                            <div className="hidden items-center space-x-8 md:flex">
                                <Link
                                    href="/"
                                    className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                >
                                    Home
                                </Link>
                                <Link
                                    href="/faq"
                                    className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                >
                                    FAQs
                                </Link>
                                <Link href="/contact-us" className="font-medium text-blue-600 dark:text-blue-400">
                                    Contact Us
                                </Link>
                                {auth.user && (
                                    <>
                                        {auth.user.role === 'customer' ? (
                                            <>
                                                <Link
                                                    href="/customer/dashboard"
                                                    className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                                >
                                                    My Dashboard
                                                </Link>
                                                <Link
                                                    href="/customer/bookings"
                                                    className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                                >
                                                    My Bookings
                                                </Link>
                                            </>
                                        ) : (
                                            <Link
                                                href="/dashboard"
                                                className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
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
                                        <div className="hidden items-center space-x-2 text-sm text-gray-600 sm:flex dark:text-gray-400">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                                                <span className="font-medium text-blue-600 dark:text-blue-400">
                                                    {auth.user?.name?.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <span className="font-medium">{auth.user?.name}</span>
                                        </div>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="text-sm text-red-600 transition-colors hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                                        >
                                            Logout
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="text-sm text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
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
                            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                <Mail className="h-8 w-8 text-white" />
                            </div>
                            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Get in Touch</h1>
                            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
                                Have a question or feedback? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact Form */}
                <section className="py-16">
                    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                        {flash?.success && (
                            <div className="mb-8 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
                                <p className="text-sm font-medium text-green-800 dark:text-green-200">{flash.success}</p>
                            </div>
                        )}

                        <div className="rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
                            <form onSubmit={submit} className="space-y-6">
                                {/* Name Field */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Name
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-base shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        placeholder="Enter your name"
                                        required
                                    />
                                    {errors.name && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-base shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        placeholder="Enter your email"
                                        required
                                    />
                                    {errors.email && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
                                </div>

                                {/* Subject Field */}
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Subject
                                    </label>
                                    <input
                                        id="subject"
                                        type="text"
                                        value={data.subject}
                                        onChange={(e) => setData('subject', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-base shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        placeholder="What is this regarding?"
                                        required
                                    />
                                    {errors.subject && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.subject}</p>}
                                </div>

                                {/* Message Field */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={6}
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-base shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        placeholder="Tell us more about your inquiry..."
                                        required
                                    />
                                    {errors.message && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <Send className="h-5 w-5" />
                                        {processing ? 'Sending...' : 'Send Message'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="mt-12 grid gap-6 sm:grid-cols-2">
                            <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Email Us</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">support@Star T&amp;T.com</p>
                            </div>
                            <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Call Us</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">+95 9 123 456 789</p>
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
