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
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import employees from '@/routes/employees';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { MoreHorizontal, Plus, UserPlus, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { toast } from 'sonner';
import { useState, useCallback, useMemo } from 'react';

interface Employee {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: string;
    created_at: string;
    employee?: {
        position?: string;
        hire_date?: string;
    };
}

interface EmployeesPageProps {
    employees: {
        data: Employee[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search: string;
        position: string;
    };
    positions: string[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Employees',
        href: employees.index().url,
    },
];

export default function EmployeesPage({ employees: employeesData, filters, positions }: EmployeesPageProps) {
    const [searchValue, setSearchValue] = useState(filters.search || '');

    const applyFilters = useCallback((newFilters: Record<string, string>) => {
        const params: Record<string, string | number> = { ...filters, ...newFilters, page: 1 };
        // Remove empty values
        Object.keys(params).forEach(key => {
            if (!params[key]) delete params[key];
        });
        router.get(employees.index().url, params, { preserveState: true, preserveScroll: true });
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

    const handlePositionChange = (value: string) => {
        applyFilters({ position: value === 'all' ? '' : value });
    };

    const clearFilters = () => {
        setSearchValue('');
        router.get(employees.index().url, {}, { preserveState: true, preserveScroll: true });
    };

    const hasActiveFilters = filters.search || filters.position;

    const handleDelete = (employeeId: number, employeeName: string) => {
        if (confirm(`Are you sure you want to delete ${employeeName}?`)) {
            router.delete(employees.destroy(employeeId).url, {
                onSuccess: () => {
                    toast.success('Employee deleted successfully!', {
                        description: `${employeeName} has been removed from the employee list.`,
                    });
                },
                onError: () => {
                    toast.error('Failed to delete employee', {
                        description: 'An error occurred while trying to delete the employee.',
                    });
                },
            });
        }
    };

    const handlePerPageChange = (value: string) => {
        router.get(employees.index().url, { per_page: value }, { preserveState: true, preserveScroll: true });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString();
    };

    const formatHireDate = (dateString?: string) => {
        return dateString ? new Date(dateString).toLocaleDateString() : 'Not specified';
    };

    const calculateTenure = (hireDateString?: string) => {
        if (!hireDateString) return 'N/A';
        const hireDate = new Date(hireDateString);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - hireDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const years = Math.floor(diffDays / 365);
        const months = Math.floor((diffDays % 365) / 30);
        
        if (years > 0) {
            return `${years}y ${months}m`;
        } else {
            return `${months}m`;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Employees - Travel & Tour Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employee Management</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Manage your travel company staff and their profiles</p>
                    </div>
                    <Link href={employees.create().url}>
                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                            <UserPlus className="mr-2 h-4 w-4" />
                            Add New Employee
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <UserPlus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeesData.total}</p>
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
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeesData.data.length}</p>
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
                                    {employeesData.current_page} / {employeesData.last_page}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900">
                                <UserPlus className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            </div>
                    <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Per Page</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeesData.per_page}</p>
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
                                    placeholder="Search by name, email, phone..."
                                    value={searchValue}
                                    onChange={handleSearchChange}
                                    className="pl-9"
                                />
                            </div>
                            <Select value={filters.position || 'all'} onValueChange={handlePositionChange}>
                                <SelectTrigger className="w-full md:w-48">
                                    <SelectValue placeholder="All Positions" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Positions</SelectItem>
                                    {positions.map((position) => (
                                        <SelectItem key={position} value={position}>
                                            {position}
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
                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Employees List</h2>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>Position</TableHead>
                                        <TableHead>Hire Date</TableHead>
                                        <TableHead>Tenure</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {employeesData.data.length > 0 ? (
                                        employeesData.data.map((employee) => (
                                            <TableRow key={employee.id}>
                                                <TableCell className="font-medium">{employee.name}</TableCell>
                                                <TableCell>{employee.email}</TableCell>
                                                <TableCell>{employee.phone}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{employee.employee?.position || 'Not specified'}</Badge>
                                                </TableCell>
                                                <TableCell>{formatHireDate(employee.employee?.hire_date)}</TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">{calculateTenure(employee.employee?.hire_date)}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="default"
                                                        className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                                    >
                                                        Active
                                                    </Badge>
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
                                                                <Link href={employees.show(employee.id).url}>View Details</Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem asChild>
                                                                <Link href={employees.edit(employee.id).url}>Edit Employee</Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                className="text-red-600 dark:text-red-400"
                                                                onClick={() => handleDelete(employee.id, employee.name)}
                                                            >
                                                                Delete Employee
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={8} className="py-8 text-center">
                                                <div className="flex flex-col items-center">
                                                    <UserPlus className="mb-4 h-12 w-12 text-gray-400" />
                                                    <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">No employees found</h3>
                                                    <p className="mb-4 text-gray-600 dark:text-gray-400">
                                                        Get started by adding your first employee.
                                                    </p>
                                                    <Link href={employees.create().url}>
                                                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                                                            <UserPlus className="mr-2 h-4 w-4" />
                                                            Add Employee
                                                        </Button>
                                                    </Link>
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
                                    Showing {(employeesData.current_page - 1) * employeesData.per_page + 1} to{' '}
                                    {Math.min(employeesData.current_page * employeesData.per_page, employeesData.total)} of {employeesData.total}{' '}
                                    employees
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Show:</span>
                                    <Select value={employeesData.per_page.toString()} onValueChange={handlePerPageChange}>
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
                            
                            {employeesData.last_page > 1 && (
                                <div className="flex items-center space-x-2">
                                    {/* First Page */}
                                    {employeesData.current_page > 2 && (
                                        <>
                                            <Link preserveScroll href={employees.index({ query: { page: 1 } }).url}>
                                                <Button variant="outline" size="sm">
                                                    1
                                                </Button>
                                            </Link>
                                            {employeesData.current_page > 3 && (
                                                <span className="text-gray-400">...</span>
                                            )}
                                        </>
                                    )}

                                    {/* Previous Page */}
                                    {employeesData.current_page > 1 && (
                                        <Link preserveScroll href={employees.index({ query: { page: employeesData.current_page - 1 } }).url}>
                                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                                                <ChevronLeft className="h-4 w-4" />
                                                Previous
                                            </Button>
                                        </Link>
                                    )}

                                    {/* Current Page and Adjacent Pages */}
                                    {Array.from({ length: Math.min(5, employeesData.last_page) }, (_, i) => {
                                        let pageNumber;
                                        if (employeesData.last_page <= 5) {
                                            pageNumber = i + 1;
                                        } else if (employeesData.current_page <= 3) {
                                            pageNumber = i + 1;
                                        } else if (employeesData.current_page >= employeesData.last_page - 2) {
                                            pageNumber = employeesData.last_page - 4 + i;
                                        } else {
                                            pageNumber = employeesData.current_page - 2 + i;
                                        }

                                        if (pageNumber >= 1 && pageNumber <= employeesData.last_page) {
                                            return (
                                                <Link
                                                    key={pageNumber}
                                                    preserveScroll
                                                    href={employees.index({ query: { page: pageNumber } }).url}
                                                >
                                                    <Button
                                                        variant={pageNumber === employeesData.current_page ? "default" : "outline"}
                                                        size="sm"
                                                        className={pageNumber === employeesData.current_page ? "bg-blue-600 text-white" : ""}
                                                    >
                                                        {pageNumber}
                                                    </Button>
                                                </Link>
                                            );
                                        }
                                        return null;
                                    })}

                                    {/* Next Page */}
                                    {employeesData.current_page < employeesData.last_page && (
                                        <Link preserveScroll href={employees.index({ query: { page: employeesData.current_page + 1 } }).url}>
                                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                                                Next
                                                <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                    )}

                                    {/* Last Page */}
                                    {employeesData.current_page < employeesData.last_page - 1 && (
                                        <>
                                            {employeesData.current_page < employeesData.last_page - 2 && (
                                                <span className="text-gray-400">...</span>
                                            )}
                                            <Link preserveScroll href={employees.index({ query: { page: employeesData.last_page } }).url}>
                                                <Button variant="outline" size="sm">
                                                    {employeesData.last_page}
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
