import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import bookings from '@/routes/bookings';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Calendar, DollarSign, Mail, MapPin, Phone, Save, User, Users, Award } from 'lucide-react';
import { toast } from 'sonner';

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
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
}

interface Booking {
    id: number;
    customer: Customer;
    tour: Tour;
    booking_date: string;
    status: string;
    total_prices: number;
    points_earned: number;
    created_at: string;
}

interface BookingShowProps {
    booking: Booking;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Bookings',
        href: bookings.index().url,
    },
    {
        title: 'Booking Details',
        href: '#',
    },
];

export default function BookingShow({ booking }: BookingShowProps) {
    const { data, setData, patch, processing } = useForm({
        status: booking.status,
    });

    const handleStatusUpdate = (e: React.FormEvent) => {
        e.preventDefault();

        patch(bookings.update(booking.id).url, {
            onSuccess: () => {
                toast.success('Status updated successfully!', {
                    description: `Booking status has been updated to ${data.status}.`,
                });
            },
            onError: () => {
                toast.error('Failed to update status', {
                    description: 'An error occurred while updating the booking status.',
                });
            },
        });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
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

    const calculateDuration = () => {
        const start = new Date(booking.tour.start_date);
        const end = new Date(booking.tour.end_date);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Booking #${booking.id} - Travel & Tour Management`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={bookings.index().url}>
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Bookings
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Booking #{booking.id}</h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400">View and manage booking details</p>
                        </div>
                    </div>
                    <Badge variant="outline" className={getStatusColor(booking.status)}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </Badge>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Customer Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Customer Information
                            </CardTitle>
                            <CardDescription>Customer details and contact information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                    <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Full Name</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{booking.customer.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                    <Mail className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Email Address</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{booking.customer.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                    <Phone className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{booking.customer.phone}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Tour Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="h-5 w-5" />
                                Tour Information
                            </CardTitle>
                            <CardDescription>Tour details and specifications</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900">
                                    <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tour Name</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{booking.tour.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900">
                                    <Badge className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tour Type</p>
                                    <Badge variant="secondary" className="mt-1 capitalize">
                                        {booking.tour.tour_type}
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-pink-100 p-2 dark:bg-pink-900">
                                    <BookOpen className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Description</p>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{booking.tour.description}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-cyan-100 p-2 dark:bg-cyan-900">
                                    <Users className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Capacity</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{booking.tour.capacity} people</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                    <Award className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Reward Points</p>
                                    <p className="font-medium text-yellow-600 dark:text-yellow-400">{booking.tour.points} pts</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Booking Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="h-5 w-5" />
                                Booking Details
                            </CardTitle>
                            <CardDescription>Booking dates and financial information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                    <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Booking Date</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{formatDate(booking.booking_date)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-800">
                                    <Calendar className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Created</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{formatDate(booking.created_at)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                    <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Amount</p>
                                    <p className="text-lg font-bold text-green-600 dark:text-green-400">{formatPrice(booking.total_prices)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                    <Award className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Points Earned</p>
                                    <p className="text-lg font-bold text-yellow-600 dark:text-yellow-400">{booking.points_earned} pts</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Tour Schedule */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Tour Schedule
                        </CardTitle>
                        <CardDescription>Tour dates and duration information</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
                                    <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Start Date</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{formatDate(booking.tour.start_date)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900">
                                    <Calendar className="h-6 w-6 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">End Date</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{formatDate(booking.tour.end_date)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900">
                                    <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Duration</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{calculateDuration()} days</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Status Management */}
                <Card>
                    <CardHeader>
                        <CardTitle>Manage Booking Status</CardTitle>
                        <CardDescription>Update the current status of this booking</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleStatusUpdate} className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                    <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Current Status</p>
                                    <Badge variant="outline" className={getStatusColor(booking.status)}>
                                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex-1">
                                    <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select new status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="confirmed">Confirmed</SelectItem>
                                            <SelectItem value="cancelled">Cancelled</SelectItem>
                                            <SelectItem value="completed">Completed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button type="submit" disabled={processing || data.status === booking.status}>
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'Updating...' : 'Update Status'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
