import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import bookings from '@/routes/bookings';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { useState, useCallback, useMemo } from 'react';
import { 
    BookOpen, 
    Calendar, 
    ChevronLeft, 
    ChevronRight, 
    DollarSign, 
    Eye, 
    MoreHorizontal, 
    Plus, 
    Trash2, 
    Users,
    Search,
    X
} from 'lucide-react';

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
}

interface Tour {
    id: number;
    name: string;
    start_date: string;
    end_date: string;
    price: number;
    tour_type: string;
}

interface Booking {
    id: number;
    customer: Customer;
    tour: Tour;
    booking_date: string;
    status: string;
    total_prices: number;
    created_at: string;
}

interface BookingsPageProps {
    bookings: {
        data: Booking[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search: string;
        status: string;
        tour_id: string;
    };
    statuses: string[];
    tours: { id: number; name: string }[];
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
];

export default function BookingsPage({ bookings: bookingsData, filters, statuses, tours: toursList }: BookingsPageProps) {
    const [searchValue, setSearchValue] = useState(filters.search || '');

    const applyFilters = useCallback((newFilters: Record<string, string>) => {
        const params: Record<string, string | number> = { ...filters, ...newFilters, page: 1 };
        // Remove empty values
        Object.keys(params).forEach(key => {
            if (!params[key]) delete params[key];
        });
        router.get(bookings.index().url, params, { preserveState: true, preserveScroll: true });
    }, [filters]);

    // Debounced search
    const debouncedSearch = useMemo(
        () => {
            let timeoutId: NodeJS.Timeout;
            return (value: string) => {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    applyFilters({ search: value });
                }, 300);
            };
        },
        [applyFilters]
    );

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        debouncedSearch(value);
    };

    const handleStatusChange = (value: string) => {
        applyFilters({ status: value === 'all' ? '' : value });
    };

    const handleTourChange = (value: string) => {
        applyFilters({ tour_id: value === 'all' ? '' : value });
    };

    const clearFilters = () => {
        setSearchValue('');
        router.get(bookings.index().url, {}, { preserveState: true, preserveScroll: true });
    };

    const hasActiveFilters = filters.search || filters.status || filters.tour_id;

    const handleDelete = (bookingId: number, customerName: string) => {
        if (confirm(`Are you sure you want to delete booking for ${customerName}?`)) {
            router.delete(bookings.destroy(bookingId).url, {
                onSuccess: () => {
                    toast.success('Booking deleted successfully!', {
                        description: `Booking for ${customerName} has been removed.`,
                    });
                },
                onError: () => {
                    toast.error('Failed to delete booking', {
                        description: 'An error occurred while trying to delete the booking.',
                    });
                },
            });
        }
    };

    const handlePerPageChange = (value: string) => {
        router.get(bookings.index().url, { per_page: value }, { preserveState: true, preserveScroll: true });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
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

    const getStatusCount = (status: string) => {
        return bookingsData.data.filter(booking => booking.status === status).length;
    };

    const getTotalRevenue = () => {
        return bookingsData.data.reduce((total, booking) => {
            if (booking.status === 'confirmed' || booking.status === 'completed') {
                return total + booking.total_prices;
            }
            return total;
        }, 0);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bookings - Travel & Tour Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Booking Management</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Manage customer bookings and reservations</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Bookings</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookingsData.total}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                <Plus className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Confirmed</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{getStatusCount('confirmed')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                <Calendar className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{getStatusCount('pending')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                <DollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                    <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Revenue</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatPrice(getTotalRevenue())}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters Section */}
                <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-1 flex-col gap-4 md:flex-row md:items-center">
                            <div className="relative flex-1 md:max-w-xs">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    type="text"
                                    placeholder="Search by customer or tour..."
                                    value={searchValue}
                                    onChange={handleSearchChange}
                                    className="pl-9"
                                />
                            </div>
                            <Select value={filters.status || 'all'} onValueChange={handleStatusChange}>
                                <SelectTrigger className="w-full md:w-40">
                                    <SelectValue placeholder="All Statuses" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Statuses</SelectItem>
                                    {statuses.map((status) => (
                                        <SelectItem key={status} value={status}>
                                            {status.charAt(0).toUpperCase() + status.slice(1)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={filters.tour_id || 'all'} onValueChange={handleTourChange}>
                                <SelectTrigger className="w-full md:w-56">
                                    <SelectValue placeholder="All Tours" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Tours</SelectItem>
                                    {toursList.map((tour) => (
                                        <SelectItem key={tour.id} value={tour.id.toString()}>
                                            {tour.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        {hasActiveFilters && (
                            <Button variant="outline" onClick={clearFilters} className="flex items-center gap-2">
                                <X className="h-4 w-4" />
                                Clear Filters
                            </Button>
                        )}
                    </div>
                </div>

                {/* Table Section */}
                <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                    <div className="p-6">
                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Bookings List</h2>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Customer</TableHead>
                                        <TableHead>Tour</TableHead>
                                        <TableHead>Tour Dates</TableHead>
                                        <TableHead>Booking Date</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Total Price</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {bookingsData.data.length > 0 ? (
                                        bookingsData.data.map((booking) => (
                                            <TableRow key={booking.id}>
                                                <TableCell className="font-medium">
                                                    <div>
                                                        <div className="font-semibold text-gray-900 dark:text-white">
                                                            {booking.customer.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400">
                                                            {booking.customer.email}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div>
                                                        <div className="font-medium text-gray-900 dark:text-white">
                                                            {booking.tour.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                                                            {booking.tour.tour_type}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="text-sm">
                                                        <div className="text-gray-900 dark:text-white">
                                                            {formatDate(booking.tour.start_date)}
                                                        </div>
                                                        <div className="text-gray-500 dark:text-gray-400">
                                                            to {formatDate(booking.tour.end_date)}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {formatDate(booking.booking_date)}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge 
                                                        variant="outline" 
                                                        className={getStatusColor(booking.status)}
                                                    >
                                                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="font-semibold text-green-600 dark:text-green-400">
                                                    {formatPrice(booking.total_prices)}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <span className="sr-only">Open menu</span>
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem asChild>
                                                                <Link href={bookings.show(booking.id).url}>View Details</Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                className="text-red-600 dark:text-red-400"
                                                                onClick={() => handleDelete(booking.id, booking.customer.name)}
                                                            >
                                                                Delete Booking
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-8">
                                                <div className="flex flex-col items-center gap-2">
                                                    <BookOpen className="h-8 w-8 text-gray-400" />
                                                    <p className="text-gray-500 dark:text-gray-400">No bookings found</p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        {/* Advanced Pagination */}
                        <div className="mt-6 flex items-center justify-between border-t pt-6">
                            <div className="flex items-center gap-4">
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Showing {(bookingsData.current_page - 1) * bookingsData.per_page + 1} to{' '}
                                    {Math.min(bookingsData.current_page * bookingsData.per_page, bookingsData.total)} of {bookingsData.total}{' '}
                                    bookings
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Show:</span>
                                    <Select value={bookingsData.per_page.toString()} onValueChange={handlePerPageChange}>
                                        <SelectTrigger className="h-8 w-16">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="5">5</SelectItem>
                                            <SelectItem value="10">10</SelectItem>
                                            <SelectItem value="25">25</SelectItem>
                                            <SelectItem value="50">50</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">per page</span>
                                </div>
                            </div>
                            
                            {bookingsData.last_page > 1 && (
                                <div className="flex items-center space-x-2">
                                    {/* First Page */}
                                    {bookingsData.current_page > 2 && (
                                        <>
                                            <Link preserveScroll href={bookings.index({ query: { page: 1 } }).url}>
                                                <Button variant="outline" size="sm">
                                                    1
                                                </Button>
                                            </Link>
                                            {bookingsData.current_page > 3 && (
                                                <span className="text-gray-400">...</span>
                                            )}
                                        </>
                                    )}

                                    {/* Previous Page */}
                                    {bookingsData.current_page > 1 && (
                                        <Link preserveScroll href={bookings.index({ query: { page: bookingsData.current_page - 1 } }).url}>
                                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                                                <ChevronLeft className="h-4 w-4" />
                                                Previous
                                            </Button>
                                        </Link>
                                    )}

                                    {/* Current Page and Adjacent Pages */}
                                    {Array.from({ length: Math.min(5, bookingsData.last_page) }, (_, i) => {
                                        let pageNumber;
                                        if (bookingsData.last_page <= 5) {
                                            pageNumber = i + 1;
                                        } else if (bookingsData.current_page <= 3) {
                                            pageNumber = i + 1;
                                        } else if (bookingsData.current_page >= bookingsData.last_page - 2) {
                                            pageNumber = bookingsData.last_page - 4 + i;
                                        } else {
                                            pageNumber = bookingsData.current_page - 2 + i;
                                        }

                                        if (pageNumber >= 1 && pageNumber <= bookingsData.last_page) {
                                            return (
                                                <Link
                                                    key={pageNumber}
                                                    preserveScroll
                                                    href={bookings.index({ query: { page: pageNumber } }).url}
                                                >
                                                    <Button
                                                        variant={pageNumber === bookingsData.current_page ? "default" : "outline"}
                                                        size="sm"
                                                    >
                                                        {pageNumber}
                                                    </Button>
                                                </Link>
                                            );
                                        }
                                        return null;
                                    })}

                                    {/* Next Page */}
                                    {bookingsData.current_page < bookingsData.last_page && (
                                        <Link preserveScroll href={bookings.index({ query: { page: bookingsData.current_page + 1 } }).url}>
                                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                                                Next
                                                <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                    )}

                                    {/* Last Page */}
                                    {bookingsData.current_page < bookingsData.last_page - 1 && (
                                        <>
                                            {bookingsData.current_page < bookingsData.last_page - 2 && (
                                                <span className="text-gray-400">...</span>
                                            )}
                                            <Link preserveScroll href={bookings.index({ query: { page: bookingsData.last_page } }).url}>
                                                <Button variant="outline" size="sm">
                                                    {bookingsData.last_page}
                                                </Button>
                                            </Link>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
