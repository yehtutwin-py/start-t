import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import employees from '@/routes/employees';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Edit, Mail, Phone, User, Briefcase } from 'lucide-react';

interface Employee {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: string;
    created_at: string;
    updated_at: string;
    employee?: {
        position?: string;
        hire_date?: string;
        created_at: string;
        updated_at: string;
    };
}

interface EmployeeShowPageProps {
    employee: Employee;
}

export default function EmployeeShowPage({ employee }: EmployeeShowPageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
        {
            title: 'Employees',
            href: employees.index().url,
        },
        {
            title: employee.name,
            href: employees.show(employee.id).url,
        },
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const calculateTenure = (hireDateString?: string) => {
        if (!hireDateString) return 'Not specified';
        const hireDate = new Date(hireDateString);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - hireDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const years = Math.floor(diffDays / 365);
        const months = Math.floor((diffDays % 365) / 30);
        
        if (years > 0) {
            return `${years} years and ${months} months`;
        } else {
            return `${months} months`;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${employee.name} - Employee Details`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={employees.index().url}>
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Employees
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{employee.name}</h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Employee Details & Information</p>
                        </div>
                    </div>
                    <Link href={employees.edit(employee.id).url}>
                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Employee
                        </Button>
                    </Link>
                </div>

                {/* Employee Information Cards */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Basic Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Basic Information
                            </CardTitle>
                            <CardDescription>Personal details and contact information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                    <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Full Name</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{employee.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                    <Mail className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Email Address</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{employee.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                    <Phone className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{employee.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900">
                                    <Badge className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Role</p>
                                    <Badge variant="secondary" className="mt-1">
                                        {employee.role}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Employment Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Briefcase className="h-5 w-5" />
                                Employment Information
                            </CardTitle>
                            <CardDescription>Position, hire date, and tenure details</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900">
                                    <Briefcase className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Position</p>
                                    <Badge variant="outline" className="mt-1">
                                        {employee.employee?.position || 'Not specified'}
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-pink-100 p-2 dark:bg-pink-900">
                                    <Calendar className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Hire Date</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {employee.employee?.hire_date 
                                            ? formatDate(employee.employee.hire_date) 
                                            : 'Not specified'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                    <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tenure</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {calculateTenure(employee.employee?.hire_date)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                    <Badge className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                                    <Badge variant="default" className="mt-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                        Active
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Account Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Account Activity
                        </CardTitle>
                        <CardDescription>Registration and last update information</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                    <Calendar className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Account Created</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {formatDateTime(employee.created_at)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                    <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Last Updated</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {formatDateTime(employee.updated_at)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
