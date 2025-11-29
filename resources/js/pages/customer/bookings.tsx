import { CustomerNavigation } from '@/components/customer-navigation';
import customer from '@/routes/customer';
import bookingRoutes from '@/routes/customer/bookings';
import { type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Calendar, MapPin, Users, XCircle, Plane } from 'lucide-react';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import { useEffect } from 'react';

interface Booking {
    id: number;
    tour: {
        id: number;
        name: string;
        description: string;
        start_date: string;
        end_date: string;
        price: number;
        tour_type: string;
        image?: string;
    };
    booking_date: string;
    status: string;
    total_prices: number;
    payment_status: string;
    payment_method?: string;
    points_used?: number;
    points_discount?: number;
}

interface CustomerBookingsProps extends SharedData {
    bookings: Booking[];
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function CustomerBookings() {
    const { auth, bookings, flash } = usePage<CustomerBookingsProps>().props;

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success('Success', {
                description: flash.success,
            });
        }
        if (flash?.error) {
            toast.error('Error', {
                description: flash.error,
            });
        }
    }, [flash]);

    const handleCancelBooking = (bookingId: number, tourName: string) => {
        if (confirm(`Are you sure you want to cancel your booking for "${tourName}"?\n\nThis action cannot be undone.`)) {
            router.post(`/customer/bookings/${bookingId}/cancel`, {}, {
                preserveScroll: true,
                onSuccess: () => {
                    // Success is handled by flash messages
                },
                onError: () => {
                    toast.error('Cancellation Failed', {
                        description: 'An error occurred while canceling your booking.',
                    });
                },
            });
        }
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const getPaymentStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            paid: 'bg-green-100 text-green-800 border-green-200',
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            unpaid: 'bg-red-100 text-red-800 border-red-200',
            failed: 'bg-gray-100 text-gray-800 border-gray-200',
        };
        return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            confirmed: 'bg-green-100 text-green-800 border-green-200',
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            cancelled: 'bg-red-100 text-red-800 border-red-200',
            completed: 'bg-blue-100 text-blue-800 border-blue-200',
        };
        return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
        <>
            <Head title="My Bookings - Star T&amp;T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <CustomerNavigation />

                {/* Header */}
                <section className="py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Link
                                    href={customer.dashboard()}
                                    className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                                >
                                    <ArrowLeft className="mr-1 h-4 w-4" />
                                    Back to Dashboard
                                </Link>
                            </div>
                        </div>
                        <div className="mt-6">
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">My Bookings</h1>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Manage and track your travel reservations.</p>
                        </div>
                    </div>
                </section>

                {/* Bookings Content */}
                <section className="pb-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {bookings.length > 0 ? (
                            <div className="space-y-6">
                                {bookings.map((booking) => (
                                    <div
                                        key={booking.id}
                                        className="overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-lg dark:bg-gray-800"
                                    >
                                        <div className="p-6">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex flex-wrap items-center gap-3">
                                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{booking.tour.name}</h3>
                                                        <span
                                                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(booking.status)}`}
                                                        >
                                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                        </span>
                                                        <span
                                                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getPaymentStatusColor(booking.payment_status)}`}
                                                        >
                                                            Payment:{' '}
                                                            {booking.payment_status.charAt(0).toUpperCase() + booking.payment_status.slice(1)}
                                                        </span>
                                                    </div>
                                                    <p className="mt-2 text-gray-600 dark:text-gray-300">{booking.tour.description}</p>
                                                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                            <Calendar className="mr-2 h-4 w-4" />
                                                            <div>
                                                                <div className="font-medium">Tour Dates</div>
                                                                <div>
                                                                    {formatDate(booking.tour.start_date)} - {formatDate(booking.tour.end_date)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                            <BookOpen className="mr-2 h-4 w-4" />
                                                            <div>
                                                                <div className="font-medium">Booking Date</div>
                                                                <div>{formatDate(booking.booking_date)}</div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                            <Users className="mr-2 h-4 w-4" />
                                                            <div>
                                                                <div className="font-medium">Total Amount</div>
                                                                <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                                                                    {formatPrice(booking.total_prices)}
                                                                </div>
                                                                {booking.points_used && booking.points_used > 0 && (
                                                                    <div className="mt-1 text-xs text-green-600 dark:text-green-400">
                                                                        ✓ {booking.points_used} points used (-{formatPrice(booking.points_discount || 0)})
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="ml-6 flex flex-col space-y-2">
                                                    {booking.payment_status === 'unpaid' && 
                                                     booking.status !== 'cancelled' && 
                                                     booking.status !== 'completed' && (
                                                        <Link
                                                            href={bookingRoutes.payment(booking.id).url}
                                                            className="inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
                                                        >
                                                            Complete Payment
                                                        </Link>
                                                    )}
                                                    <Link
                                                        href={`/customer/tours/${booking.tour.id}`}
                                                        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                                    >
                                                        View Tour
                                                    </Link>
                                                    {booking.status !== 'cancelled' && 
                                                     booking.status !== 'completed' && (
                                                        <button 
                                                            onClick={() => handleCancelBooking(booking.id, booking.tour.name)}
                                                            className="inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none"
                                                        >
                                                            <XCircle className="h-4 w-4" />
                                                            Cancel Booking
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-lg bg-white py-16 text-center shadow-md dark:bg-gray-800">
                                <div className="mx-auto max-w-md">
                                    <BookOpen className="mx-auto h-16 w-16 text-gray-400" />
                                    <h3 className="mt-6 text-xl font-medium text-gray-900 dark:text-white">No bookings yet</h3>
                                    <p className="mt-4 text-gray-500 dark:text-gray-400">
                                        You haven't made any bookings yet. Start exploring our amazing tour packages!
                                    </p>
                                    <div className="mt-8">
                                        <Link
                                            href="/customer/tours"
                                            className="inline-flex items-center rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                        >
                                            <MapPin className="mr-2 h-5 w-5" />
                                            Browse Tours
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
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
            <Toaster />
        </>
    );
}
