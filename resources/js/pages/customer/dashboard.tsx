import { CustomerNavigation } from '@/components/customer-navigation';
import { dashboard } from '@/routes';
import customer from '@/routes/customer';
import tours from '@/routes/tours';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Award, BookOpen, Calendar, Camera, MapPin, Mountain, Plane, Star, Users, Waves } from 'lucide-react';

interface Tour {
    id: number;
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    price: number;
    capacity: number;
    tour_type: string;
    image?: string;
}

interface CustomerDashboardProps extends SharedData {
    featuredTours: Tour[];
}

export default function CustomerDashboard() {
    const { auth, featuredTours } = usePage<CustomerDashboardProps>().props;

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

    const getTourTypeIcon = (type: string) => {
        const icons: Record<string, React.ReactNode> = {
            adventure: <Mountain className="h-5 w-5" />,
            cultural: <Camera className="h-5 w-5" />,
            wildlife: <Mountain className="h-5 w-5" />,
            beach: <Waves className="h-5 w-5" />,
            mountain: <Mountain className="h-5 w-5" />,
            city: <Camera className="h-5 w-5" />,
            spiritual: <Star className="h-5 w-5" />,
            food: <Camera className="h-5 w-5" />,
        };
        return icons[type] || <MapPin className="h-5 w-5" />;
    };

    const getTourTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            adventure: 'bg-orange-100 text-orange-800 border-orange-200',
            cultural: 'bg-purple-100 text-purple-800 border-purple-200',
            wildlife: 'bg-green-100 text-green-800 border-green-200',
            beach: 'bg-blue-100 text-blue-800 border-blue-200',
            mountain: 'bg-gray-100 text-gray-800 border-gray-200',
            city: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            spiritual: 'bg-indigo-100 text-indigo-800 border-indigo-200',
            food: 'bg-red-100 text-red-800 border-red-200',
        };
        return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
        <>
            <Head title="My Dashboard - Star T&amp;T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <CustomerNavigation />

                {/* Hero Section */}
                <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-20 sm:py-24">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Welcome back, {auth.user?.name}!
                            </h1>
                            <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-blue-100">
                                Ready for your next adventure? Discover amazing destinations and manage your travel experiences.
                            </p>
                            
                            {/* Points Display */}
                            <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-sm px-6 py-3 border border-white/20">
                                <div className="rounded-full bg-yellow-400/20 p-2">
                                    <Award className="h-6 w-6 text-yellow-300" />
                                </div>
                                <div className="text-left">
                                    <p className="text-sm text-blue-100">Your Reward Points</p>
                                    <p className="text-2xl font-bold text-white">{auth.user?.points || 0} pts</p>
                                </div>
                            </div>
                            
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                <Link
                                    href="/customer/tours"
                                    className="rounded-md bg-white px-6 py-3 text-base font-semibold text-blue-600 shadow-sm hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
                                >
                                    Explore Tours
                                </Link>
                                <Link
                                    href={customer.bookings()}
                                    className="text-base font-semibold leading-6 text-white hover:text-blue-100 transition-colors"
                                >
                                    View My Bookings <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="py-16 -mt-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-12 text-center">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Quick Actions</h2>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">Manage your travel experience</p>
                        </div>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            <Link
                                href={customer.bookings()}
                                className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-gray-800"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
                                            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">My Bookings</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">View and manage your reservations</p>
                                    </div>
                                </div>
                            </Link>

                            <Link
                                href="/customer/tours"
                                className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-gray-800"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900">
                                            <MapPin className="h-8 w-8 text-green-600 dark:text-green-400" />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Browse Tours</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Discover new destinations</p>
                                    </div>
                                </div>
                            </Link>

                            <Link
                                href="/"
                                className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-gray-800"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900">
                                            <Plane className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Plan Trip</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Start planning your adventure</p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Featured Tours Section */}
                <section className="bg-white py-16 dark:bg-gray-800">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-12 text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">Recommended Tours</h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Handpicked experiences just for you</p>
                        </div>

                        {featuredTours.length > 0 ? (
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {featuredTours.map((tour) => (
                                    <div
                                        key={tour.id}
                                        className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl dark:bg-gray-900"
                                    >
                                        {/* image or fallback */}
                                        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900">
                                            {tour.image ? (
                                                <img
                                                    src={`/storage/${tour.image}`}
                                                    alt={tour.name}
                                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center">
                                                    <div className="p-8 text-center">
                                                        <div className="mb-4 flex justify-center">
                                                            <div className="rounded-full bg-white p-3 shadow-lg dark:bg-gray-800">
                                                                {getTourTypeIcon(tour.tour_type)}
                                                            </div>
                                                        </div>
                                                        <div
                                                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getTourTypeColor(tour.tour_type)}`}
                                                        >
                                                            {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6">
                                            <h3 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                                                {tour.name}
                                            </h3>
                                            <p className="mb-4 line-clamp-2 text-gray-600 dark:text-gray-300">{tour.description}</p>
                                            <div className="mb-4 flex items-center justify-between">
                                                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                    <Calendar className="mr-1 h-4 w-4" />
                                                    {formatDate(tour.start_date)}
                                                </div>
                                                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                    <Users className="mr-1 h-4 w-4" />
                                                    {tour.capacity} people
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatPrice(tour.price)}</span>
                                                <Link
                                                    href={`/customer/tours/${tour.id}`}
                                                    className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                                                >
                                                    View Details
                                                    <ArrowRight className="ml-1 h-4 w-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-12 text-center">
                                <div className="mx-auto max-w-md">
                                    <MapPin className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">No tours available</h3>
                                    <p className="mt-2 text-gray-500 dark:text-gray-400">We're working on amazing tour packages. Check back soon!</p>
                                </div>
                            </div>
                        )}

                        <div className="mt-12 text-center">
                            <Link
                                href="/customer/tours"
                                className="inline-flex items-center rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                            >
                                View All Tours
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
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
