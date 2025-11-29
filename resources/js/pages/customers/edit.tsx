import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import customers from '@/routes/customers';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save, User } from 'lucide-react';
import { toast } from 'sonner';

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

interface CustomerEditPageProps {
    customer: Customer;
}

export default function CustomerEditPage({ customer }: CustomerEditPageProps) {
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
        {
            title: 'Edit',
            href: customers.edit(customer.id).url,
        },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: customer.name || '',
        email: customer.email || '',
        phone: customer.phone || '',
        password: '',
        password_confirmation: '',
        nationality: customer.customer?.nationality || '',
        date_of_birth: customer.customer?.date_of_birth || '',
        member_points: customer.customer?.member_points || 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(customers.update(customer.id).url, {
            onSuccess: () => {
                toast.success('Customer updated successfully!', {
                    description: `${customer.name}'s information has been updated.`,
                });
            },
            onError: () => {
                toast.error('Failed to update customer', {
                    description: 'Please check the form for errors and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${customer.name} - Customer Management`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={customers.show(customer.id).url}>
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Details
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Customer</h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Update {customer.name}'s information</p>
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {/* Basic Information Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    Basic Information
                                </CardTitle>
                                <CardDescription>Update personal details and contact information</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name *</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={errors.name ? 'border-red-500' : ''}
                                        placeholder="Enter full name"
                                    />
                                    {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address *</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className={errors.email ? 'border-red-500' : ''}
                                        placeholder="Enter email address"
                                    />
                                    {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number *</Label>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className={errors.phone ? 'border-red-500' : ''}
                                        placeholder="Enter phone number"
                                    />
                                    {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Travel Information Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    Travel Information
                                </CardTitle>
                                <CardDescription>Update nationality, birth date (required), and membership details</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="nationality">Nationality *</Label>
                                    <Input
                                        id="nationality"
                                        name="nationality"
                                        type="text"
                                        value={data.nationality}
                                        onChange={(e) => setData('nationality', e.target.value)}
                                        className={errors.nationality ? 'border-red-500' : ''}
                                        placeholder="Enter nationality"
                                        required
                                    />
                                    {errors.nationality && <p className="text-sm text-red-600">{errors.nationality}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="date_of_birth">Date of Birth *</Label>
                                    <Input
                                        id="date_of_birth"
                                        name="date_of_birth"
                                        type="date"
                                        value={data.date_of_birth}
                                        onChange={(e) => setData('date_of_birth', e.target.value)}
                                        className={errors.date_of_birth ? 'border-red-500' : ''}
                                        required
                                    />
                                    {errors.date_of_birth && <p className="text-sm text-red-600">{errors.date_of_birth}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="member_points">Member Points</Label>
                                    <Input
                                        id="member_points"
                                        name="member_points"
                                        type="number"
                                        min="0"
                                        value={data.member_points}
                                        onChange={(e) => setData('member_points', parseInt(e.target.value) || 0)}
                                        className={errors.member_points ? 'border-red-500' : ''}
                                        placeholder="Enter member points"
                                    />
                                    {errors.member_points && <p className="text-sm text-red-600">{errors.member_points}</p>}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Password Update Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Change Password</CardTitle>
                            <CardDescription>Leave blank to keep current password</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="password">New Password</Label>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className={errors.password ? 'border-red-500' : ''}
                                        placeholder="Enter new password"
                                    />
                                    {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password_confirmation">Confirm New Password</Label>
                                    <Input
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className={errors.password_confirmation ? 'border-red-500' : ''}
                                        placeholder="Confirm new password"
                                    />
                                    {errors.password_confirmation && <p className="text-sm text-red-600">{errors.password_confirmation}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-4">
                        <Link href={customers.show(customer.id).url}>
                            <Button type="button" variant="outline">
                                Cancel
                            </Button>
                        </Link>
                        <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                            <Save className="mr-2 h-4 w-4" />
                            {processing ? 'Updating...' : 'Update Customer'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
