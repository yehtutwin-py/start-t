import { dashboard, login, register } from '@/routes';
import customer from '@/routes/customer';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Calendar, Camera, MapPin, Mountain, Plane, Star, Users, Waves } from 'lucide-react';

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

interface WelcomePageProps extends SharedData {
    featuredTours: Tour[];
}

export default function Welcome() {
    const { auth, featuredTours } = usePage<WelcomePageProps>().props;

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
            <Head title="Star T&amp;T Travels - Your Journey Begins Here">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <nav className="relative z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-md dark:border-gray-700/50 dark:bg-gray-900/80">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Plane className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                <span className="text-xl font-bold text-gray-900 dark:text-white">Star T&amp;T</span>
                            </div>
                            <div className="hidden items-center space-x-6 md:flex">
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
                                <Link
                                    href="/contact-us"
                                    className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                >
                                    Contact Us
                                </Link>
                            </div>
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={auth.user.role === 'customer' ? customer.dashboard() : dashboard()}
                                        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link href={login()} className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                                            Log in
                                        </Link>
                                        <Link
                                            href={register()}
                                            className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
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
                <section className="relative py-20 sm:py-32">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl dark:text-white">
                                Discover Amazing
                                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                                    Travel Experiences
                                </span>
                            </h1>
                            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
                                Embark on unforgettable journeys with our carefully curated tour packages. From adventure expeditions to cultural
                                immersions, we make your travel dreams come true.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                <a
                                    href="#featured-tours"
                                    className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                >
                                    Explore Tours
                                </a>
                                <a
                                    href="#destinations"
                                    className="flex items-center gap-1 text-sm leading-6 font-semibold text-gray-900 dark:text-white"
                                >
                                    Learn more <ArrowRight className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Featured Tours Section */}
                <section id="featured-tours" className="bg-white py-20 dark:bg-gray-800">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">Featured Tour Packages</h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Discover our most popular destinations and experiences</p>
                        </div>

                        {featuredTours.length > 0 ? (
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {featuredTours.map((tour) => (
                                    <div
                                        key={tour.id}
                                        className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl dark:bg-gray-900"
                                    >
                                        <div className="relative aspect-[4/3] overflow-hidden">
                                            {tour.image ? (
                                                <img
                                                    src={`/storage/${tour.image}`}
                                                    alt={tour.name}
                                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900">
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
                                            {/* Tour type badge overlay for images */}
                                            {tour.image && (
                                                <div className="absolute top-4 left-4">
                                                    <div
                                                        className={`inline-flex items-center rounded-full border bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur-sm ${getTourTypeColor(tour.tour_type)}`}
                                                    >
                                                        {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)}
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

                {/* Why Choose Us Section */}
                <section className="bg-gray-50 py-20 dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                                Why Choose Star T&amp;T Travels?
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            <div className="text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                                    <Star className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="mt-6 text-lg font-medium text-gray-900 dark:text-white">Expert Guides</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">
                                    Professional and knowledgeable local guides for authentic experiences
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                                    <Users className="h-8 w-8 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="mt-6 text-lg font-medium text-gray-900 dark:text-white">Small Groups</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">
                                    Intimate group sizes for personalized attention and better experiences
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900">
                                    <MapPin className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                                </div>
                                <h3 className="mt-6 text-lg font-medium text-gray-900 dark:text-white">Unique Destinations</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">Access to hidden gems and off-the-beaten-path locations</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-blue-600 py-20 dark:bg-blue-700">
                    <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to Start Your Adventure?</h2>
                        <p className="mt-6 text-lg leading-8 text-blue-100">
                            Join thousands of happy travelers who have discovered the world with us.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            {!auth.user && (
                                <Link
                                    href={register()}
                                    className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-sm hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Get Started Today
                                </Link>
                            )}
                            <Link href="/customer/tours" className="flex items-center gap-1 text-sm leading-6 font-semibold text-white">
                                Browse All Tours <ArrowRight className="h-4 w-4" />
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
