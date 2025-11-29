import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Link, router } from '@inertiajs/react';
import { Plus, MoreHorizontal, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import tours from '@/routes/tours';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { useState, useCallback, useMemo } from 'react';

interface Tour {
    id: number;
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    price: number;
    capacity: number;
    tour_type: string;
    created_at: string;
    updated_at: string;
    image?: string;
}

interface Props {
    tours: {
        data: Tour[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search: string;
        tour_type: string;
        price_min: string;
        price_max: string;
    };
    tourTypes: string[];
}

export default function Tours({ tours: toursData, filters, tourTypes }: Props) {
    const [searchValue, setSearchValue] = useState(filters.search || '');
    const [priceMinValue, setPriceMinValue] = useState(filters.price_min || '');
    const [priceMaxValue, setPriceMaxValue] = useState(filters.price_max || '');

    const breadcrumbs = [
        { title: 'Tours', href: tours.index().url },
    ];

    const applyFilters = useCallback((newFilters: Record<string, string>) => {
        const params: Record<string, string | number> = { ...filters, ...newFilters, page: 1 };
        // Remove empty values
        Object.keys(params).forEach(key => {
            if (!params[key]) delete params[key];
        });
        router.get(tours.index().url, params, { preserveState: true, preserveScroll: true });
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

    // Debounced price filter
    const debouncedPrice = useMemo(
        () => {
            let timeoutId: NodeJS.Timeout;
            return (priceMin: string, priceMax: string) => {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    applyFilters({ price_min: priceMin, price_max: priceMax });
                }, 500);
            };
        },
        [applyFilters]
    );

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        debouncedSearch(value);
    };

    const handleTourTypeChange = (value: string) => {
        applyFilters({ tour_type: value === 'all' ? '' : value });
    };

    const handlePriceMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setPriceMinValue(value);
        debouncedPrice(value, priceMaxValue);
    };

    const handlePriceMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setPriceMaxValue(value);
        debouncedPrice(priceMinValue, value);
    };

    const clearFilters = () => {
        setSearchValue('');
        setPriceMinValue('');
        setPriceMaxValue('');
        router.get(tours.index().url, {}, { preserveState: true, preserveScroll: true });
    };

    const hasActiveFilters = filters.search || filters.tour_type || filters.price_min || filters.price_max;

    const handleDelete = (tourId: number, tourName: string) => {
        if (confirm(`Are you sure you want to delete ${tourName}?`)) {
            router.delete(tours.destroy(tourId).url, {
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

    const handlePerPageChange = (value: string) => {
        router.get(tours.index().url, { per_page: value }, { preserveState: true, preserveScroll: true });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    const formatDate = (dateString: string) => {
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

    const truncateDescription = (description: string, maxLength: number = 80) => {
        if (description.length <= maxLength) return description;
        return description.substring(0, maxLength) + '...';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tour Management</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Manage your tour packages and itineraries</p>
                    </div>
                    <Link href={tours.create().url}>
                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                            <Plus className="mr-2 h-4 w-4" />
                            Add New Tour
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <Plus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tours</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{toursData.total}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                <Plus className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">This Page</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{toursData.data.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                <MoreHorizontal className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Page</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {toursData.current_page} / {toursData.last_page}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900">
                                <Plus className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            </div>
                    <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Per Page</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{toursData.per_page}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters Section */}
                <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center">
                            <div className="relative flex-1 md:max-w-xs">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    type="text"
                                    placeholder="Search by name or description..."
                                    value={searchValue}
                                    onChange={handleSearchChange}
                                    className="pl-9"
                                />
                            </div>
                            <Select value={filters.tour_type || 'all'} onValueChange={handleTourTypeChange}>
                                <SelectTrigger className="w-full md:w-48">
                                    <SelectValue placeholder="All Tour Types" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Tour Types</SelectItem>
                                    {tourTypes.map((tourType) => (
                                        <SelectItem key={tourType} value={tourType}>
                                            {tourType.charAt(0).toUpperCase() + tourType.slice(1)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <div className="flex items-center gap-2">
                                <Input
                                    type="number"
                                    placeholder="Min price"
                                    value={priceMinValue}
                                    onChange={handlePriceMinChange}
                                    className="w-28"
                                />
                                <span className="text-gray-500">-</span>
                                <Input
                                    type="number"
                                    placeholder="Max price"
                                    value={priceMaxValue}
                                    onChange={handlePriceMaxChange}
                                    className="w-28"
                                />
                            </div>
                            {hasActiveFilters && (
                                <Button variant="outline" onClick={clearFilters} className="flex items-center gap-2">
                                    <X className="h-4 w-4" />
                                    Clear Filters
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                    <div className="p-6">
                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Tours List</h2>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Tour Name</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Start Date</TableHead>
                                        <TableHead>End Date</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>Capacity</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {toursData.data.length > 0 ? (
                                        toursData.data.map((tour: Tour) => (
                                            <TableRow key={tour.id}>
                                                <TableCell>
                                                    <div>
                                                        <div className="font-medium">{tour.name}</div>
                                                        <div className="text-sm text-gray-600 dark:text-gray-400">
                                                            {truncateDescription(tour.description)}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge 
                                                        variant="outline" 
                                                        className={getTourTypeColor(tour.tour_type)}
                                                    >
                                                        {tour.tour_type.charAt(0).toUpperCase() + tour.tour_type.slice(1)}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>{formatDate(tour.start_date)}</TableCell>
                                                <TableCell>{formatDate(tour.end_date)}</TableCell>
                                                <TableCell className="font-medium">
                                                    {formatPrice(tour.price)}
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm">{tour.capacity} people</span>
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
                                                                <Link href={tours.show(tour.id).url}>View Details</Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem asChild>
                                                                <Link href={tours.edit(tour.id).url}>Edit Tour</Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                className="text-red-600 dark:text-red-400"
                                                                onClick={() => handleDelete(tour.id, tour.name)}
                                                            >
                                                                Delete Tour
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={7} className="py-8 text-center">
                                                <div className="flex flex-col items-center">
                                                    <Plus className="mb-4 h-12 w-12 text-gray-400" />
                                                    <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">No tours found</h3>
                                                    <p className="mb-4 text-gray-600 dark:text-gray-400">
                                                        Get started by adding your first tour package.
                                                    </p>
                                                    <Link href={tours.create().url}>
                                                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                                                            <Plus className="mr-2 h-4 w-4" />
                                                            Add Tour
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        {/* Pagination */}
                        <div className="mt-6 flex items-center justify-between border-t pt-6">
                            <div className="flex items-center gap-4">
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Showing {(toursData.current_page - 1) * toursData.per_page + 1} to{' '}
                                    {Math.min(toursData.current_page * toursData.per_page, toursData.total)} of {toursData.total}{' '}
                                    tours
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Show:</span>
                                    <Select value={toursData.per_page.toString()} onValueChange={handlePerPageChange}>
                                        <SelectTrigger className="h-8 w-16">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="5">5</SelectItem>
                                            <SelectItem value="10">10</SelectItem>
                                            <SelectItem value="15">15</SelectItem>
                                            <SelectItem value="25">25</SelectItem>
                                            <SelectItem value="50">50</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">per page</span>
                                </div>
                            </div>
                            
                            {toursData.last_page > 1 && (
                                <div className="flex items-center space-x-2">
                                    {/* First Page */}
                                    {toursData.current_page > 2 && (
                                        <>
                                            <Link preserveScroll href={tours.index({ query: { page: 1 } }).url}>
                                                <Button variant="outline" size="sm">
                                                    1
                                                </Button>
                                            </Link>
                                            {toursData.current_page > 3 && (
                                                <span className="text-gray-400">...</span>
                                            )}
                                        </>
                                    )}

                                    {/* Previous Page */}
                                    {toursData.current_page > 1 && (
                                        <Link preserveScroll href={tours.index({ query: { page: toursData.current_page - 1 } }).url}>
                                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                                                <ChevronLeft className="h-4 w-4" />
                                                Previous
                                            </Button>
                                        </Link>
                                    )}

                                    {/* Current Page and Adjacent Pages */}
                                    {Array.from({ length: Math.min(5, toursData.last_page) }, (_, i) => {
                                        let pageNumber;
                                        if (toursData.last_page <= 5) {
                                            pageNumber = i + 1;
                                        } else if (toursData.current_page <= 3) {
                                            pageNumber = i + 1;
                                        } else if (toursData.current_page >= toursData.last_page - 2) {
                                            pageNumber = toursData.last_page - 4 + i;
                                        } else {
                                            pageNumber = toursData.current_page - 2 + i;
                                        }

                                        if (pageNumber >= 1 && pageNumber <= toursData.last_page) {
                                            return (
                                                <Link
                                                    key={pageNumber}
                                                    preserveScroll
                                                    href={tours.index({ query: { page: pageNumber } }).url}
                                                >
                                                    <Button
                                                        variant={pageNumber === toursData.current_page ? "default" : "outline"}
                                                        size="sm"
                                                        className={pageNumber === toursData.current_page ? "bg-blue-600 text-white" : ""}
                                                    >
                                                        {pageNumber}
                                                    </Button>
                                                </Link>
                                            );
                                        }
                                        return null;
                                    })}

                                    {/* Next Page */}
                                    {toursData.current_page < toursData.last_page && (
                                        <Link preserveScroll href={tours.index({ query: { page: toursData.current_page + 1 } }).url}>
                                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                                                Next
                                                <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                    )}

                                    {/* Last Page */}
                                    {toursData.current_page < toursData.last_page - 1 && (
                                        <>
                                            {toursData.current_page < toursData.last_page - 2 && (
                                                <span className="text-gray-400">...</span>
                                            )}
                                            <Link preserveScroll href={tours.index({ query: { page: toursData.last_page } }).url}>
                                                <Button variant="outline" size="sm">
                                                    {toursData.last_page}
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
