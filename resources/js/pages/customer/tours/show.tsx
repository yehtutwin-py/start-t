import { CustomerNavigation } from '@/components/customer-navigation';
import { Toaster } from '@/components/ui/sonner';
import customer from '@/routes/customer';
import { type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Award,
    Calendar,
    Camera,
    Check,
    Clock,
    Images as ImagesIcon,
    MapPin,
    Mountain,
    Star,
    Users,
    Waves,
    Plane,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface GalleryImage {
    id: number;
    image_path: string;
    caption?: string;
    order: number;
}

interface Review {
    id: number;
    tour_id: number;
    user_id: number;
    rating: number;
    comment: string;
    created_at: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
}

interface Tour {
    id: number;
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    price: number;
    capacity: number;
    points: number;
    tour_type: string;
    image?: string;
    gallery_images?: GalleryImage[];
    reviews?: Review[];
}

interface CustomerTourShowProps extends SharedData {
    tour: Tour;
    hasBooked: boolean;
    userReview: Review | null;
    averageRating: number;
    reviewsCount: number;
    relatedTours: Tour[];
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function CustomerTourShow() {
    const { auth, tour, hasBooked, userReview, averageRating, reviewsCount, relatedTours, flash } = usePage<CustomerTourShowProps>().props;

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success('Booking Successful!', {
                description: flash.success,
            });
        }
        if (flash?.error) {
            toast.error('Booking Failed', {
                description: flash.error,
            });
        }
    }, [flash]);

    const handleBookTour = () => {
        console.log('handleBookTour called'); // Debug log

        if (!auth.user) {
            toast.error('Not Logged In', {
                description: 'Please login to book a tour.',
            });
            router.visit('/login');
            return;
        }

        // Check if tour has already started
        if (hasAlreadyStarted()) {
            toast.error('Booking Unavailable', {
                description: 'This tour has already started and cannot be booked.',
            });
            return;
        }

        console.log('Booking tour:', tour.id); // Debug log
        toast.info('Processing...', {
            description: 'Submitting your booking request...',
        });

        router.post(
            `/customer/tours/${tour.id}/book`,
            {},
            {
                preserveScroll: true,
                onStart: () => {
                    console.log('Booking request started'); // Debug log
                },
                onSuccess: (page) => {
                    console.log('Booking success:', page); // Debug log
                    // Success is handled by flash messages
                },
                onError: (errors) => {
                    console.log('Booking error:', errors); // Debug log
                    toast.error('Booking Failed', {
                        description: 'An error occurred while processing your booking.',
                    });
                },
                onFinish: () => {
                    console.log('Booking request finished'); // Debug log
                },
            },
        );
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const getTourTypeIcon = (type: string) => {
        const icons: Record<string, React.ReactNode> = {
            adventure: <Mountain className="h-8 w-8" />,
            cultural: <Camera className="h-8 w-8" />,
            wildlife: <Mountain className="h-8 w-8" />,
            beach: <Waves className="h-8 w-8" />,
            mountain: <Mountain className="h-8 w-8" />,
            city: <Camera className="h-8 w-8" />,
            spiritual: <Star className="h-8 w-8" />,
            food: <Camera className="h-8 w-8" />,
        };
        return icons[type] || <MapPin className="h-8 w-8" />;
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

    const calculateDuration = () => {
        const start = new Date(tour.start_date);
        const end = new Date(tour.end_date);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const isStartingSoon = () => {
        const start = new Date(tour.start_date);
        const today = new Date();
        const diffTime = start.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 30 && diffDays > 0;
    };

    const hasAlreadyStarted = () => {
        const start = new Date(tour.start_date);
        const today = new Date();
        return start <= today;
    };

    return (
        <>
            <Head title={`${tour.name} - Star T&amp;T Travels`}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <CustomerNavigation />

                {/* Tour Header */}
                <section className="py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-6 flex items-center space-x-4">
                            <Link
                                href="/customer/tours"
                                className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                <ArrowLeft className="mr-1 h-4 w-4" />
                                Back to Tours
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            {/* Tour Image */}
                            <div className="lg:col-span-2">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                                    {tour.image ? (
                                        <img src={`/storage/${tour.image}`} alt={tour.name} className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="h-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900">
                                            <div className="flex h-full items-center justify-center p-16">
                                                <div className="text-center">
                                                    <div className="mb-8 flex justify-center">
                                                        <div className="rounded-full bg-white p-6 shadow-lg dark:bg-gray-800">
                                                            {getTourTypeIcon(tour.tour_type)}
                                                        </div>
                                                    </div>
                                                    <div
                                                        className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium ${getTourTypeColor(tour.tour_type)}`}
                                                    >
                                                        {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)} Experience
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {/* Tour type badge overlay for images */}
                                    {tour.image && (
                                        <div className="absolute top-6 left-6">
                                            <div
                                                className={`inline-flex items-center rounded-full border bg-white/90 px-4 py-2 text-sm font-medium backdrop-blur-sm ${getTourTypeColor(tour.tour_type)}`}
                                            >
                                                {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)} Experience
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Booking Card */}
                            <div className="lg:col-span-1">
                                <div className="sticky top-8 rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                    <div className="mb-6">
                                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{formatPrice(tour.price)}</div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400">per person</div>
                                    </div>

                                    <div className="mb-6 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <Calendar className="mr-2 h-4 w-4" />
                                                Start Date
                                            </div>
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(tour.start_date)}</div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <Calendar className="mr-2 h-4 w-4" />
                                                End Date
                                            </div>
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(tour.end_date)}</div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <Clock className="mr-2 h-4 w-4" />
                                                Duration
                                            </div>
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{calculateDuration()} days</div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <Users className="mr-2 h-4 w-4" />
                                                Group Size
                                            </div>
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">Up to {tour.capacity} people</div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <Award className="mr-2 h-4 w-4" />
                                                Reward Points
                                            </div>
                                            <div className="text-sm font-medium text-yellow-600 dark:text-yellow-400">{tour.points} pts</div>
                                        </div>
                                    </div>

                                    {isStartingSoon() && (
                                        <div className="mb-6 rounded-lg bg-orange-50 p-4 dark:bg-orange-900/20">
                                            <div className="flex">
                                                <div className="flex-shrink-0">
                                                    <Clock className="h-5 w-5 text-orange-400" />
                                                </div>
                                                <div className="ml-3">
                                                    <h3 className="text-sm font-medium text-orange-800 dark:text-orange-200">Starting Soon!</h3>
                                                    <div className="mt-2 text-sm text-orange-700 dark:text-orange-300">
                                                        This tour starts in less than 30 days. Book now to secure your spot!
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {auth.user ? (
                                        hasBooked ? (
                                            <div className="w-full rounded-lg bg-green-100 px-6 py-3 text-center">
                                                <div className="flex items-center justify-center space-x-2 text-green-800">
                                                    <Check className="h-5 w-5" />
                                                    <span className="text-base font-medium">Already Booked</span>
                                                </div>
                                                <p className="mt-1 text-sm text-green-600">You have already booked this tour</p>
                                            </div>
                                        ) : hasAlreadyStarted() ? (
                                            <div className="w-full rounded-lg bg-gray-100 px-6 py-3 text-center">
                                                <div className="flex items-center justify-center space-x-2 text-gray-600">
                                                    <Clock className="h-5 w-5" />
                                                    <span className="text-base font-medium">Tour Unavailable</span>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">This tour has already started</p>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={handleBookTour}
                                                className="w-full rounded-lg bg-blue-600 px-6 py-3 text-center text-base font-medium text-white shadow-sm transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                            >
                                                Book This Tour
                                            </button>
                                        )
                                    ) : hasAlreadyStarted() ? (
                                        <div className="w-full rounded-lg bg-gray-100 px-6 py-3 text-center">
                                            <div className="flex items-center justify-center space-x-2 text-gray-600">
                                                <Clock className="h-5 w-5" />
                                                <span className="text-base font-medium">Tour Unavailable</span>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-500">This tour has already started</p>
                                        </div>
                                    ) : (
                                        <Link
                                            href="/login"
                                            className="block w-full rounded-lg bg-blue-600 px-6 py-3 text-center text-base font-medium text-white shadow-sm transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                        >
                                            Login to Book
                                        </Link>
                                    )}

                                    <div className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                                        Free cancellation up to 24 hours before tour starts
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tour Details */}
                <section className="py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">
                                    <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">{tour.name}</h1>
                                    <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">{tour.description}</p>

                                    <div className="mt-8">
                                        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">What's Included</h2>
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                                                <div className="mr-3 h-2 w-2 rounded-full bg-green-500"></div>
                                                Professional tour guide
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                                                <div className="mr-3 h-2 w-2 rounded-full bg-green-500"></div>
                                                Transportation
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                                                <div className="mr-3 h-2 w-2 rounded-full bg-green-500"></div>
                                                Entrance fees
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-300">
                                                <div className="mr-3 h-2 w-2 rounded-full bg-green-500"></div>
                                                Small group experience
                                            </div>
                                        </div>
                                    </div>

                                    {/* Gallery Images */}
                                    {tour.gallery_images && tour.gallery_images.length > 0 && (
                                        <div className="mt-8">
                                            <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white">
                                                <ImagesIcon className="h-5 w-5" />
                                                Photo Gallery
                                            </h2>
                                            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                                                {tour.gallery_images.map((image, index) => (
                                                    <div
                                                        key={image.id}
                                                        className="group relative aspect-video overflow-hidden rounded-lg border-2 border-gray-200 transition-all hover:border-blue-400 hover:shadow-lg dark:border-gray-700"
                                                    >
                                                        <img
                                                            src={`/storage/${image.image_path}`}
                                                            alt={image.caption || `Gallery image ${index + 1}`}
                                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                                        />
                                                        {image.caption && (
                                                            <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                                                                <p className="text-sm font-medium">{image.caption}</p>
                                                            </div>
                                                        )}
                                                        <div className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-gray-700">
                                                            {index + 1}/{tour.gallery_images?.length || 0}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Reviews Section */}
                <section className="py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">
                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reviews</h2>
                                            <div className="mt-2 flex items-center gap-4">
                                                <div className="flex items-center">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            className={`h-5 w-5 ${
                                                                star <= Math.round(averageRating || 0)
                                                                    ? 'fill-yellow-400 text-yellow-400'
                                                                    : 'text-gray-300 dark:text-gray-600'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                                                    {averageRating > 0 ? averageRating.toFixed(1) : 'No ratings yet'}
                                                </span>
                                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                                    ({reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'})
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Write Review Form */}
                                    {auth.user && !userReview && (
                                        <div className="mb-8 rounded-lg border-2 border-dashed border-gray-300 p-6 dark:border-gray-600">
                                            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Write a Review</h3>
                                            <form
                                                onSubmit={(e) => {
                                                    e.preventDefault();
                                                    const formData = new FormData(e.currentTarget);
                                                    router.post(`/tours/${tour.id}/reviews`, {
                                                        rating: formData.get('rating'),
                                                        comment: formData.get('comment'),
                                                    });
                                                }}
                                                className="space-y-4"
                                            >
                                                <div>
                                                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                        Rating
                                                    </label>
                                                    <div className="flex gap-2">
                                                        {[1, 2, 3, 4, 5].map((rating) => (
                                                            <label key={rating} className="cursor-pointer">
                                                                <input
                                                                    type="radio"
                                                                    name="rating"
                                                                    value={rating}
                                                                    required
                                                                    className="peer sr-only"
                                                                />
                                                                <Star className="h-8 w-8 text-gray-300 transition-colors peer-checked:fill-yellow-400 peer-checked:text-yellow-400 hover:text-yellow-400 dark:text-gray-600" />
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                        Your Review
                                                    </label>
                                                    <textarea
                                                        name="comment"
                                                        rows={4}
                                                        required
                                                        placeholder="Share your experience with this tour..."
                                                        className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-base shadow-sm transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                                    />
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                                                >
                                                    Submit Review
                                                </button>
                                            </form>
                                        </div>
                                    )}

                                    {/* User's Existing Review */}
                                    {userReview && (
                                        <div className="mb-8 rounded-lg border-2 border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-900/20">
                                            <div className="mb-3 flex items-center justify-between">
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Your Review</h3>
                                                <button
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to delete your review?')) {
                                                            router.delete(`/reviews/${userReview.id}`);
                                                        }
                                                    }}
                                                    className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                            <div className="mb-3 flex items-center gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        className={`h-5 w-5 ${
                                                            star <= userReview.rating
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'text-gray-300 dark:text-gray-600'
                                                        }`}
                                                    />
                                                ))}
                                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                                    {new Date(userReview.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-gray-700 dark:text-gray-300">{userReview.comment}</p>
                                        </div>
                                    )}

                                    {/* Reviews List */}
                                    <div className="space-y-6">
                                        {tour.reviews && tour.reviews.length > 0 ? (
                                            tour.reviews.map((review) => (
                                                <div
                                                    key={review.id}
                                                    className="border-b border-gray-200 pb-6 last:border-0 dark:border-gray-700"
                                                >
                                                    <div className="mb-3 flex items-start justify-between">
                                                        <div>
                                                            <div className="mb-1 flex items-center gap-3">
                                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                                                                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                                                                        {review.user.name.charAt(0).toUpperCase()}
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    <p className="font-semibold text-gray-900 dark:text-white">{review.user.name}</p>
                                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                        {new Date(review.created_at).toLocaleDateString('en-US', {
                                                                            year: 'numeric',
                                                                            month: 'long',
                                                                            day: 'numeric',
                                                                        })}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            {[1, 2, 3, 4, 5].map((star) => (
                                                                <Star
                                                                    key={star}
                                                                    className={`h-4 w-4 ${
                                                                        star <= review.rating
                                                                            ? 'fill-yellow-400 text-yellow-400'
                                                                            : 'text-gray-300 dark:text-gray-600'
                                                                    }`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="py-12 text-center">
                                                <Star className="mx-auto h-12 w-12 text-gray-400" />
                                                <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">No reviews yet</h3>
                                                <p className="mt-2 text-gray-500 dark:text-gray-400">
                                                    Be the first to review this tour!
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related Tours */}
                {relatedTours.length > 0 && (
                    <section className="bg-white py-16 dark:bg-gray-800">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="mb-12 text-center">
                                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">Similar Tours</h2>
                                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                                    You might also enjoy these {tour.tour_type} experiences
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {relatedTours.map((relatedTour) => (
                                    <div
                                        key={relatedTour.id}
                                        className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl dark:bg-gray-900"
                                    >
                                        <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900">
                                            <div className="p-6 text-center">
                                                <div className="mb-4 flex justify-center">
                                                    <div className="rounded-full bg-white p-3 shadow-lg dark:bg-gray-800">
                                                        {getTourTypeIcon(relatedTour.tour_type)}
                                                    </div>
                                                </div>
                                                <div
                                                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getTourTypeColor(relatedTour.tour_type)}`}
                                                >
                                                    {relatedTour.tour_type.charAt(0).toUpperCase() + relatedTour.tour_type.slice(1)}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="mb-2 text-lg font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                                                {relatedTour.name}
                                            </h3>
                                            <p className="mb-4 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">{relatedTour.description}</p>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                                    {formatPrice(relatedTour.price)}
                                                </span>
                                                <Link
                                                    href={`/customer/tours/${relatedTour.id}`}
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
                        </div>
                    </section>
                )}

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
