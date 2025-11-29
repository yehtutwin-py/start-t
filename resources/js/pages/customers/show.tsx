import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import customers from '@/routes/customers';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Edit, Globe, Mail, Phone, Star, User } from 'lucide-react';

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: string;
    created_at: string;
    updated_at: string;
    customer?: {
        nationality?: string;
        date_of_birth?: string;
        member_points?: number;
        created_at: string;
        updated_at: string;
    };
}

interface CustomerShowPageProps {
    customer: Customer;
}

export default function CustomerShowPage({ customer }: CustomerShowPageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
        {
            title: 'Customers',
            href: customers.index().url,
        },
        {
            title: customer.name,
            href: customers.show(customer.id).url,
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

    const formatMemberPoints = (points?: number) => {
        return points ? points.toLocaleString() : '0';
    };

    const calculateAge = (birthDate?: string) => {
        if (!birthDate) return 'Not specified';
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return `${age} years old`;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${customer.name} - Customer Details`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={customers.index().url}>
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Customers
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Customer Details & Information</p>
                        </div>
                    </div>
                    <Link href={customers.edit(customer.id).url}>
                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Customer
                        </Button>
                    </Link>
                </div>

                {/* Customer Information Cards */}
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
                                    <p className="font-medium text-gray-900 dark:text-white">{customer.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                    <Mail className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Email Address</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{customer.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                    <Phone className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{customer.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900">
                                    <Badge className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Role</p>
                                    <Badge variant="secondary" className="mt-1">
                                        {customer.role}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Travel Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="h-5 w-5" />
                                Travel Information
                            </CardTitle>
                            <CardDescription>Nationality, age, and membership details</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900">
                                    <Globe className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Nationality</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {customer.customer?.nationality || 'Not specified'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-pink-100 p-2 dark:bg-pink-900">
                                    <Calendar className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Date of Birth</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {customer.customer?.date_of_birth 
                                            ? formatDate(customer.customer.date_of_birth) 
                                            : 'Not specified'}
                                    </p>
                                    {customer.customer?.date_of_birth && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {calculateAge(customer.customer.date_of_birth)}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                    <Star className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Member Points</p>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                                            {formatMemberPoints(customer.customer?.member_points)} points
                                        </Badge>
                                    </div>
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
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Joined Date</p>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {formatDateTime(customer.created_at)}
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
                                        {formatDateTime(customer.updated_at)}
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
