import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import employees from '@/routes/employees';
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
        title: 'Employees',
        href: employees.index().url,
    },
    {
        title: 'Create',
        href: employees.create().url,
    },
];

const positions = [
    'Tour Manager',
    'Tour Guide', 
    'Travel Coordinator',
    'Travel Consultant',
    'Customer Service Representative',
    'Operations Manager',
    'Marketing Specialist',
    'Finance Manager',
    'Booking Agent',
    'Transportation Manager',
    'Safety Coordinator',
    'Equipment Manager',
    'Quality Assurance Manager',
    'Content Creator',
    'IT Administrator',
    'HR Manager',
];

export default function CreateEmployeePage() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        position: '',
        hire_date: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(employees.store().url, {
            onSuccess: () => {
                toast.success('Employee created successfully!', {
                    description: `${data.name} has been added to the employee list.`,
                });
            },
            onError: () => {
                toast.error('Failed to create employee', {
                    description: 'Please check the form for errors and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Employee - Travel & Tour Management" />
            
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Create New Employee
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Add a new employee to your travel and tour team
                        </p>
                    </div>
                    <Link href={employees.index().url}>
                        <Button variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Employees
                        </Button>
                    </Link>
                </div>

                {/* Form Section */}
                <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Employee Information</h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Enter the details for the new employee</p>
                    </div>

                    <div className="mx-auto max-w-2xl">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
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
                                        placeholder="employee@ttapp.com"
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
                                    <Label htmlFor="position">Position *</Label>
                                    <Select onValueChange={(value) => setData('position', value)} required>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Select position" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {positions.map((position) => (
                                                <SelectItem key={position} value={position}>
                                                    {position}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.position} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="hire_date">Hire Date *</Label>
                                    <Input
                                        id="hire_date"
                                        type="date"
                                        value={data.hire_date}
                                        onChange={(e) => setData('hire_date', e.target.value)}
                                        required
                                        max={new Date().toISOString().split('T')[0]}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.hire_date} className="mt-1" />
                                </div>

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

                            <div className="flex items-center justify-end gap-4 pt-4">
                                <Link href={employees.index().url}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>
                                <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'Creating...' : 'Create Employee'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
