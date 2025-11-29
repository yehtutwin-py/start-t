import { GoogleTranslate } from '@/components/google-translate';
import customer from '@/routes/customer';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Menu, Plane, X } from 'lucide-react';
import { useState } from 'react';

export function CustomerNavigation() {
    const { auth } = usePage<SharedData>().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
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
                            href={customer.dashboard()}
                            className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Dashboard
                        </Link>
                        <Link 
                            href={customer.bookings()}
                            className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            My Bookings
                        </Link>
                        <Link 
                            href="/customer/tours"
                            className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Browse Tours
                        </Link>
                        <Link 
                            href="/customer/promotions"
                            className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Promotions
                        </Link>
                        <Link 
                            href="/faq"
                            className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            FAQs
                        </Link>
                        <Link 
                            href="/contact-us"
                            className="text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Contact Us
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="hidden sm:block">
                            <GoogleTranslate />
                        </div>
                        <Link
                            href="/customer/profile"
                            className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-blue-400"
                        >
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900">
                                <span className="text-blue-600 font-medium dark:text-blue-400">
                                    {auth.user?.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <span className="font-medium">{auth.user?.name}</span>
                        </Link>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="hidden sm:block text-sm text-red-600 hover:text-red-700 transition-colors dark:text-red-400 dark:hover:text-red-300"
                        >
                            Logout
                        </Link>
                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                    <div className="px-4 py-3 space-y-3">
                        <Link 
                            href="/"
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Home
                        </Link>
                        <Link 
                            href={customer.dashboard()}
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Dashboard
                        </Link>
                        <Link 
                            href={customer.bookings()}
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            My Bookings
                        </Link>
                        <Link 
                            href="/customer/tours"
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Browse Tours
                        </Link>
                        <Link 
                            href="/customer/promotions"
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Promotions
                        </Link>
                        <Link 
                            href="/faq"
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            FAQs
                        </Link>
                        <Link 
                            href="/contact-us"
                            className="block text-gray-700 hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-400"
                        >
                            Contact Us
                        </Link>
                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                            <GoogleTranslate />
                        </div>
                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                            <Link
                                href="/customer/profile"
                                className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-blue-400"
                            >
                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900">
                                    <span className="text-blue-600 font-medium dark:text-blue-400">
                                        {auth.user?.name?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <span className="font-medium">{auth.user?.name}</span>
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="text-sm text-red-600 hover:text-red-700 transition-colors dark:text-red-400 dark:hover:text-red-300"
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
