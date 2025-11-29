import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import customers from '@/routes/customers';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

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
        title: 'Create Customer',
        href: customers.create().url,
    },
];

export default function CreateCustomer() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        nationality: '',
        date_of_birth: '',
        member_points: 0,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(customers.store().url, {
            onSuccess: () => {
                toast.success('Customer created successfully!', {
                    description: `${data.name} has been added to the customer list.`,
                });
            },
            onError: () => {
                toast.error('Failed to create customer', {
                    description: 'Please check the form for errors and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Customer - Travel & Tour Management" />
            
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Create New Customer
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Add a new customer to your travel and tour system
                        </p>
                    </div>
                    <Link href={customers.index().url}>
                        <Button variant="outline">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Customers
                        </Button>
                    </Link>
                </div>

                {/* Form Section */}
                <div className="bg-white dark:bg-gray-800 rounded-lg border shadow-sm">
                    <div className="p-6">
                        <form onSubmit={submit} className="space-y-6">
                            {/* Personal Information */}
                            <div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                                    Personal Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <Label htmlFor="name">Full Name *</Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                            placeholder="Enter full name"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.name} className="mt-1" />
                                    </div>

                                    <div>
                                        <Label htmlFor="email">Email Address *</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            placeholder="Enter email address"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.email} className="mt-1" />
                                    </div>

                                    <div>
                                        <Label htmlFor="phone">Phone Number *</Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            required
                                            placeholder="+1 (555) 123-4567"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.phone} className="mt-1" />
                                    </div>

                                    <div>
                                        <Label htmlFor="nationality">Nationality *</Label>
                                        <Input
                                            id="nationality"
                                            type="text"
                                            value={data.nationality}
                                            onChange={(e) => setData('nationality', e.target.value)}
                                            required
                                            placeholder="Enter nationality"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.nationality} className="mt-1" />
                                    </div>

                                    <div>
                                        <Label htmlFor="date_of_birth">Date of Birth *</Label>
                                        <Input
                                            id="date_of_birth"
                                            type="date"
                                            value={data.date_of_birth}
                                            onChange={(e) => setData('date_of_birth', e.target.value)}
                                            required
                                            className="mt-1"
                                        />
                                        <InputError message={errors.date_of_birth} className="mt-1" />
                                    </div>

                                    <div>
                                        <Label htmlFor="member_points">Initial Member Points</Label>
                                        <Input
                                            id="member_points"
                                            type="number"
                                            min="0"
                                            value={data.member_points}
                                            onChange={(e) => setData('member_points', parseInt(e.target.value) || 0)}
                                            placeholder="0"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.member_points} className="mt-1" />
                                    </div>
                                </div>
                            </div>

                            {/* Account Security */}
                            <div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                                    Account Security
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <Label htmlFor="password">Password *</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            required
                                            placeholder="Enter password"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.password} className="mt-1" />
                                    </div>

                                    <div>
                                        <Label htmlFor="password_confirmation">Confirm Password *</Label>
                                        <Input
                                            id="password_confirmation"
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            required
                                            placeholder="Confirm password"
                                            className="mt-1"
                                        />
                                        <InputError message={errors.password_confirmation} className="mt-1" />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-end space-x-4 pt-6 border-t">
                                <Link href={customers.index().url}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>
                                <Button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white">
                                    <Save className="h-4 w-4 mr-2" />
                                    {processing ? 'Creating...' : 'Create Customer'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
