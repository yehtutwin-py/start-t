import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, router } from '@inertiajs/react';
import { ArrowLeft, Calendar, DollarSign, Edit, MapPin, Trash2, Users, Images, Star, MessageSquare, Award } from 'lucide-react';
import tours from '@/routes/tours';
import { format } from 'date-fns';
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
    created_at: string;
    updated_at: string;
}

interface Props {
    tour: Tour;
    averageRating: number;
    reviewsCount: number;
}

export default function ShowTour({ tour, averageRating, reviewsCount }: Props) {
    const breadcrumbs = [
        { title: 'Tours', href: tours.index().url },
        { title: tour.name, href: tours.show(tour.id).url },
    ];

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'EEEE, MMMM do, yyyy');
    };

    const formatDateShort = (dateString: string) => {
        return format(new Date(dateString), 'MMM dd, yyyy');
    };

    const getTourTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            'adventure': 'bg-orange-100 text-orange-800 border-orange-200',
            'cultural': 'bg-purple-100 text-purple-800 border-purple-200',
            'wildlife': 'bg-green-100 text-green-800 border-green-200',
            'beach': 'bg-blue-100 text-blue-800 border-blue-200',
            'mountain': 'bg-gray-100 text-gray-800 border-gray-200',
            'city': 'bg-yellow-100 text-yellow-800 border-yellow-200',
            'spiritual': 'bg-indigo-100 text-indigo-800 border-indigo-200',
            'food': 'bg-red-100 text-red-800 border-red-200',
        };
        return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const getTourDuration = () => {
        const start = new Date(tour.start_date);
        const end = new Date(tour.end_date);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete ${tour.name}?`)) {
            router.delete(tours.destroy(tour.id).url, {
                onSuccess: () => {
                    toast.success('Tour deleted successfully');
                },
                onError: () => {
                    toast.error('Failed to delete tour', {
                        description: 'An error occurred while trying to delete the tour.',
                    });
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="space-y-6 px-2">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm" asChild>
                        <Link href={tours.index().url}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Tours
                        </Link>
                    </Button>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold">{tour.name}</h1>
                        <p className="text-muted-foreground">
                            Tour details and information
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href={tours.edit(tour.id).url}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </Link>
                        </Button>
                        <Button variant="destructive" onClick={handleDelete}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>Tour Overview</CardTitle>
                                    <Badge 
                                        variant="outline" 
                                        className={getTourTypeColor(tour.tour_type)}
                                    >
                                        {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="prose max-w-none">
                                    <p className="text-muted-foreground leading-relaxed">
                                        {tour.description}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Tour Schedule</CardTitle>
                                <CardDescription>
                                    Important dates and duration information
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                            <Calendar className="h-4 w-4 text-green-600 dark:text-green-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                                            <p className="text-sm font-semibold">{formatDate(tour.start_date)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-red-100 p-2 dark:bg-red-900">
                                            <Calendar className="h-4 w-4 text-red-600 dark:text-red-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">End Date</p>
                                            <p className="text-sm font-semibold">{formatDate(tour.end_date)}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 p-3 bg-muted rounded-lg">
                                    <p className="text-sm font-medium">Duration: {getTourDuration()} days</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Main Tour Image */}
                        {tour.image && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Main Tour Image</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <img 
                                        src={`/storage/${tour.image}`} 
                                        alt={tour.name}
                                        className="w-full h-auto rounded-lg object-cover"
                                    />
                                </CardContent>
                            </Card>
                        )}

                        {/* Gallery Images */}
                        {tour.gallery_images && tour.gallery_images.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle className="flex items-center gap-2">
                                                <Images className="h-5 w-5" />
                                                Gallery Images
                                            </CardTitle>
                                            <CardDescription>
                                                {tour.gallery_images.length} image{tour.gallery_images.length !== 1 ? 's' : ''} in gallery
                                            </CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {tour.gallery_images.map((image, index) => (
                                            <div 
                                                key={image.id}
                                                className="relative group rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition-shadow"
                                            >
                                                <img 
                                                    src={`/storage/${image.image_path}`} 
                                                    alt={image.caption || `Gallery image ${index + 1}`}
                                                    className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                                                />
                                                {image.caption && (
                                                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 text-sm">
                                                        {image.caption}
                                                    </div>
                                                )}
                                                <div className="absolute top-2 left-2 bg-white/90 px-2 py-1 rounded text-xs font-medium">
                                                    #{image.order + 1}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Info</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                        <DollarSign className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Price</p>
                                        <p className="text-lg font-bold">{formatPrice(tour.price)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                        <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Capacity</p>
                                        <p className="text-lg font-bold">{tour.capacity} people</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                        <Award className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Points</p>
                                        <p className="text-lg font-bold">{tour.points} pts</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900">
                                        <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Type</p>
                                        <p className="text-lg font-bold capitalize">{tour.tour_type}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Record Info</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Created</p>
                                    <p className="text-sm">{formatDateShort(tour.created_at)}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                                    <p className="text-sm">{formatDateShort(tour.updated_at)}</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MessageSquare className="h-5 w-5" />
                                    Customer Reviews
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                        <Star className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                                        <div className="flex items-center gap-2">
                                            <p className="text-lg font-bold">
                                                {averageRating > 0 ? averageRating.toFixed(1) : 'N/A'}
                                            </p>
                                            {averageRating > 0 && (
                                                <div className="flex">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            className={`h-3 w-3 ${
                                                                star <= Math.round(averageRating)
                                                                    ? 'fill-yellow-400 text-yellow-400'
                                                                    : 'text-gray-300'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                        <MessageSquare className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Total Reviews</p>
                                        <p className="text-lg font-bold">{reviewsCount}</p>
                                    </div>
                                </div>
                                {tour.reviews && tour.reviews.length > 0 && (
                                    <div className="pt-3 border-t">
                                        <p className="text-sm font-medium text-muted-foreground mb-3">Recent Reviews</p>
                                        <div className="space-y-3 max-h-64 overflow-y-auto">
                                            {tour.reviews.slice(0, 3).map((review) => (
                                                <div key={review.id} className="rounded-lg bg-muted p-3">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div className="flex items-center gap-2">
                                                            <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900">
                                                                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                                                                    {review.user.name.charAt(0).toUpperCase()}
                                                                </span>
                                                            </div>
                                                            <span className="text-xs font-medium">{review.user.name}</span>
                                                        </div>
                                                        <div className="flex">
                                                            {[1, 2, 3, 4, 5].map((star) => (
                                                                <Star
                                                                    key={star}
                                                                    className={`h-3 w-3 ${
                                                                        star <= review.rating
                                                                            ? 'fill-yellow-400 text-yellow-400'
                                                                            : 'text-gray-300'
                                                                    }`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                                        {review.comment}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground mt-1">
                                                        {formatDateShort(review.created_at)}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
