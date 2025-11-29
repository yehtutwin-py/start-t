import { CustomerNavigation } from '@/components/customer-navigation';
import customer from '@/routes/customer';
import { type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Calendar, Camera, Filter, MapPin, Mountain, Star, Users, Waves, X, Plane } from 'lucide-react';
import { useState } from 'react';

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

interface PaginationData {
    current_page: number;
    data: Tour[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

interface Filters {
    start_date?: string;
    end_date?: string;
    tour_type?: string;
    sort_by: string;
    sort_order: string;
}

interface CustomerToursIndexProps extends SharedData {
    tours: PaginationData;
    tourTypes: string[];
    filters: Filters;
}

export default function CustomerToursIndex() {
    const { auth, tours, tourTypes, filters } = usePage<CustomerToursIndexProps>().props;
    
    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');
    const [tourType, setTourType] = useState(filters.tour_type || '');
    const [sortBy, setSortBy] = useState(filters.sort_by);
    const [sortOrder, setSortOrder] = useState(filters.sort_order);
    const [showFilters, setShowFilters] = useState(false);

    const handleFilterChange = () => {
        router.get('/customer/tours', {
            start_date: startDate || undefined,
            end_date: endDate || undefined,
            tour_type: tourType || undefined,
            sort_by: sortBy,
            sort_order: sortOrder,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setStartDate('');
        setEndDate('');
        setTourType('');
        setSortBy('created_at');
        setSortOrder('desc');
        
        router.get('/customer/tours', {}, {
            preserveState: true,
        });
    };

    const hasActiveFilters = startDate || endDate || tourType || sortBy !== 'created_at' || sortOrder !== 'desc';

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
            <Head title="Browse Tours - Star T&amp;T Travels">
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
                                    href="/"
                                    className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                                >
                                    <ArrowLeft className="mr-1 h-4 w-4" />
                                    Back to Home
                                </Link>
                            </div>
                        </div>
                        <div className="mt-6">
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                                Explore Our Tours
                            </h1>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                                Discover amazing destinations and book your next adventure.
                            </p>
                        </div>

                        {/* Filter Toggle Button */}
                        <div className="mt-8 flex items-center justify-between">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
                            >
                                <Filter className="h-4 w-4" />
                                {showFilters ? 'Hide Filters' : 'Show Filters'}
                                {hasActiveFilters && (
                                    <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs">
                                        •
                                    </span>
                                )}
                            </button>
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    <X className="h-4 w-4" />
                                    Clear Filters
                                </button>
                            )}
                        </div>

                        {/* Filters Panel */}
                        {showFilters && (
                            <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                                    {/* Start Date Filter */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            Start Date (From)
                                        </label>
                                        <input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                            className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                    </div>

                                    {/* End Date Filter */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            End Date (To)
                                        </label>
                                        <input
                                            type="date"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                            className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                    </div>

                                    {/* Tour Type Filter */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            Tour Type
                                        </label>
                                        <select
                                            value={tourType}
                                            onChange={(e) => setTourType(e.target.value)}
                                            className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        >
                                            <option value="">All Types</option>
                                            {tourTypes.map((type) => (
                                                <option key={type} value={type}>
                                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Sort Options */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            Sort By
                                        </label>
                                        <div className="flex gap-2">
                                            <select
                                                value={sortBy}
                                                onChange={(e) => {
                                                    setSortBy(e.target.value);
                                                    setTimeout(() => {
                                                        router.get('/customer/tours', {
                                                            start_date: startDate || undefined,
                                                            end_date: endDate || undefined,
                                                            tour_type: tourType || undefined,
                                                            sort_by: e.target.value,
                                                            sort_order: sortOrder,
                                                        }, {
                                                            preserveState: true,
                                                            preserveScroll: true,
                                                        });
                                                    }, 0);
                                                }}
                                                className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                            >
                                                <option value="created_at">Newest</option>
                                                <option value="start_date">Start Date</option>
                                                <option value="price">Price</option>
                                                <option value="name">Name</option>
                                            </select>
                                            <button
                                                onClick={() => {
                                                    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
                                                    setSortOrder(newOrder);
                                                    router.get('/customer/tours', {
                                                        start_date: startDate || undefined,
                                                        end_date: endDate || undefined,
                                                        tour_type: tourType || undefined,
                                                        sort_by: sortBy,
                                                        sort_order: newOrder,
                                                    }, {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                    });
                                                }}
                                                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                                title={sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                                            >
                                                {sortOrder === 'asc' ? '↑' : '↓'}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Apply Filters Button */}
                                <div className="mt-6 flex justify-end">
                                    <button
                                        onClick={handleFilterChange}
                                        className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
                                    >
                                        Apply Filters
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* Tours Grid */}
                <section className="pb-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {tours.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                    {tours.data.map((tour) => (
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
                                                {/* Tour type badge overlay */}
                                                <div className="absolute top-4 left-4">
                                                    <div
                                                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm ${getTourTypeColor(tour.tour_type)}`}
                                                    >
                                                        {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)}
                                                    </div>
                                                </div>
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
                                                        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                                    >
                                                        View & Book
                                                        <ArrowRight className="ml-1 h-4 w-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {tours.last_page > 1 && (
                                    <div className="mt-12 flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm text-gray-700 dark:text-gray-300">
                                                Showing {tours.from} to {tours.to} of {tours.total} tours
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            {tours.prev_page_url && (
                                                <Link
                                                    href={tours.prev_page_url}
                                                    className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                                >
                                                    Previous
                                                </Link>
                                            )}
                                            <span className="text-sm text-gray-700 dark:text-gray-300">
                                                Page {tours.current_page} of {tours.last_page}
                                            </span>
                                            {tours.next_page_url && (
                                                <Link
                                                    href={tours.next_page_url}
                                                    className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                                >
                                                    Next
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="py-12 text-center">
                                <div className="mx-auto max-w-md">
                                    <MapPin className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">No tours available</h3>
                                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                                        We're working on amazing tour packages. Check back soon!
                                    </p>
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
        </>
    );
}
