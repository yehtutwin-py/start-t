import { CustomerNavigation } from '@/components/customer-navigation';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Toaster } from '@/components/ui/sonner';
import customer from '@/routes/customer';
import { type SharedData } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Lock, Plane, Save, User } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    points: number;
    role: string;
}

interface ProfileEditProps extends SharedData {
    user: User;
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function ProfileEdit() {
    const { auth, user, flash } = usePage<ProfileEditProps>().props;

    // Profile form
    const { data: profileData, setData: setProfileData, put: updateProfile, processing: processingProfile, errors: profileErrors } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        address: user.address || '',
    });

    // Password form
    const { data: passwordData, setData: setPasswordData, put: updatePassword, processing: processingPassword, errors: passwordErrors, reset: resetPassword } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    // Handle flash messages
    useEffect(() => {
        if (flash?.success) {
            toast.success('Success', {
                description: flash.success,
            });
        }
        if (flash?.error) {
            toast.error('Error', {
                description: flash.error,
            });
        }
    }, [flash]);

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfile('/customer/profile', {
            preserveScroll: true,
            onSuccess: () => {
                // Success handled by flash message
            },
        });
    };

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updatePassword('/customer/profile/password', {
            preserveScroll: true,
            onSuccess: () => {
                resetPassword();
            },
        });
    };

    return (
        <>
            <Head title="My Profile - Star T&T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <CustomerNavigation />

                {/* Header */}
                <section className="py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-6">
                            <Link
                                href={customer.dashboard()}
                                className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                <ArrowLeft className="mr-1 h-4 w-4" />
                                Back to Dashboard
                            </Link>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">My Profile</h1>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Manage your account information and settings.</p>
                        </div>
                    </div>
                </section>

                {/* Content */}
                <section className="pb-16">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                        <div className="space-y-8">
                            {/* Rewards Points Card */}
                            <div className="rounded-lg bg-gradient-to-r from-yellow-50 to-amber-50 p-6 shadow-md dark:from-yellow-900/20 dark:to-amber-900/20">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Reward Points Balance</h2>
                                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                                            Use your points for discounts on future bookings
                                        </p>
                                    </div>
                                    <div className="rounded-full bg-yellow-500 px-6 py-3 text-center">
                                        <div className="text-3xl font-bold text-white">{user.points}</div>
                                        <div className="text-xs font-medium text-white">Points</div>
                                    </div>
                                </div>
                            </div>

                            {/* Profile Information */}
                            <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                <div className="mb-6 flex items-center space-x-3">
                                    <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Profile Information</h2>
                                </div>

                                <form onSubmit={handleProfileSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                        <div>
                                            <Label htmlFor="name">Full Name *</Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                value={profileData.name}
                                                onChange={(e) => setProfileData('name', e.target.value)}
                                                className={profileErrors.name ? 'border-red-500' : ''}
                                                required
                                            />
                                            {profileErrors.name && <InputError message={profileErrors.name} />}
                                        </div>

                                        <div>
                                            <Label htmlFor="email">Email Address *</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={profileData.email}
                                                onChange={(e) => setProfileData('email', e.target.value)}
                                                className={profileErrors.email ? 'border-red-500' : ''}
                                                required
                                            />
                                            {profileErrors.email && <InputError message={profileErrors.email} />}
                                        </div>

                                        <div>
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <Input
                                                id="phone"
                                                type="tel"
                                                value={profileData.phone}
                                                onChange={(e) => setProfileData('phone', e.target.value)}
                                                className={profileErrors.phone ? 'border-red-500' : ''}
                                                placeholder="09-XXX-XXX-XXX"
                                            />
                                            {profileErrors.phone && <InputError message={profileErrors.phone} />}
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="address">Address</Label>
                                        <Textarea
                                            id="address"
                                            value={profileData.address}
                                            onChange={(e) => setProfileData('address', e.target.value)}
                                            className={profileErrors.address ? 'border-red-500' : ''}
                                            rows={3}
                                            placeholder="Your full address"
                                        />
                                        {profileErrors.address && <InputError message={profileErrors.address} />}
                                    </div>

                                    <div className="flex justify-end">
                                        <Button type="submit" disabled={processingProfile} className="inline-flex items-center">
                                            <Save className="mr-2 h-4 w-4" />
                                            {processingProfile ? 'Saving...' : 'Save Changes'}
                                        </Button>
                                    </div>
                                </form>
                            </div>

                            {/* Change Password */}
                            <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                <div className="mb-6 flex items-center space-x-3">
                                    <Lock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Change Password</h2>
                                </div>

                                <form onSubmit={handlePasswordSubmit} className="space-y-6">
                                    <div>
                                        <Label htmlFor="current_password">Current Password *</Label>
                                        <Input
                                            id="current_password"
                                            type="password"
                                            value={passwordData.current_password}
                                            onChange={(e) => setPasswordData('current_password', e.target.value)}
                                            className={passwordErrors.current_password ? 'border-red-500' : ''}
                                            required
                                        />
                                        {passwordErrors.current_password && <InputError message={passwordErrors.current_password} />}
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                        <div>
                                            <Label htmlFor="password">New Password *</Label>
                                            <Input
                                                id="password"
                                                type="password"
                                                value={passwordData.password}
                                                onChange={(e) => setPasswordData('password', e.target.value)}
                                                className={passwordErrors.password ? 'border-red-500' : ''}
                                                required
                                            />
                                            {passwordErrors.password && <InputError message={passwordErrors.password} />}
                                            <p className="mt-1 text-xs text-gray-500">Minimum 8 characters</p>
                                        </div>

                                        <div>
                                            <Label htmlFor="password_confirmation">Confirm New Password *</Label>
                                            <Input
                                                id="password_confirmation"
                                                type="password"
                                                value={passwordData.password_confirmation}
                                                onChange={(e) => setPasswordData('password_confirmation', e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <Button type="submit" disabled={processingPassword} className="inline-flex items-center">
                                            <Lock className="mr-2 h-4 w-4" />
                                            {processingPassword ? 'Updating...' : 'Update Password'}
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 dark:bg-black">
                    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Plane className="h-6 w-6 text-blue-400" />
                                <span className="text-lg font-bold text-white">Star T&T Travels</span>
                            </div>
                            <p className="text-sm text-gray-400">© 2025 Star T&T Travels. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
            <Toaster />
        </>
    );
}
