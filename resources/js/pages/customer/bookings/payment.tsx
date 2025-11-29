import { CustomerNavigation } from '@/components/customer-navigation';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Toaster } from '@/components/ui/sonner';
import customer from '@/routes/customer';
import { type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, Upload } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Tour {
    id: number;
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    price: number;
    tour_type: string;
    image?: string;
}

interface Booking {
    id: number;
    tour: Tour;
    booking_date: string;
    status: string;
    total_prices: number;
    payment_status: string;
    points_used?: number;
    points_discount?: number;
}

interface PaymentPageProps extends SharedData {
    booking: Booking;
    userPoints: number;
    pointsValue: number; // How much 1 point is worth in USD
    errors?: Record<string, string>;
}

const paymentMethods = [
    {
        id: 'kbz_pay',
        name: 'KBZ Pay',
        icon: '💳',
        color: 'bg-blue-600',
        accountNumber: '09-123-456-789',
        accountName: 'Star T&amp;T Travel Co., Ltd',
    },
    {
        id: 'wave_pay',
        name: 'Wave Pay',
        icon: '📱',
        color: 'bg-purple-600',
        accountNumber: '09-987-654-321',
        accountName: 'Star T&amp;T Travel Co., Ltd',
    },
    {
        id: 'cb_pay',
        name: 'CB Pay',
        icon: '🏦',
        color: 'bg-green-600',
        accountNumber: '09-555-666-777',
        accountName: 'Star T&amp;T Travel Co., Ltd',
    },
    {
        id: 'aya_pay',
        name: 'AYA Pay',
        icon: '💰',
        color: 'bg-orange-600',
        accountNumber: '09-444-333-222',
        accountName: 'Star T&amp;T Travel Co., Ltd',
    },
];

export default function Payment() {
    const { auth, booking, userPoints, pointsValue, errors } = usePage<PaymentPageProps>().props;
    const [selectedMethod, setSelectedMethod] = useState<string>('');
    const [paymentProof, setPaymentProof] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string>('');
    const [processing, setProcessing] = useState(false);
    const [usePoints, setUsePoints] = useState(false);
    const [pointsToUse, setPointsToUse] = useState(0);

    // Calculate discount and final price
    const pointsDiscount = usePoints ? pointsToUse * pointsValue : 0;
    const finalPrice = Math.max(0, booking.total_prices - pointsDiscount);
    const maxPointsCanUse = Math.min(userPoints, Math.floor(booking.total_prices / pointsValue));

    const selectedPaymentMethod = paymentMethods.find((m) => m.id === selectedMethod);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPaymentProof(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // If paying entirely with points, no payment method needed
        if (finalPrice === 0 && usePoints) {
            setProcessing(true);
            router.post(`/customer/bookings/${booking.id}/payment`, {
                use_points: true,
                points_to_use: pointsToUse,
            }, {
                onSuccess: () => {
                    toast.success('Payment Completed!', {
                        description: 'Your booking has been confirmed using your reward points.',
                    });
                },
                onError: (errors) => {
                    toast.error('Payment Failed', {
                        description: errors?.message || 'Please try again.',
                    });
                },
                onFinish: () => {
                    setProcessing(false);
                },
            });
            return;
        }

        if (!selectedMethod) {
            toast.error('Please select a payment method');
            return;
        }

        if (!paymentProof) {
            toast.error('Please upload payment proof');
            return;
        }

        setProcessing(true);

        const formData = new FormData();
        formData.append('payment_method', selectedMethod);
        formData.append('payment_proof', paymentProof);
        if (usePoints) {
            formData.append('use_points', 'true');
            formData.append('points_to_use', pointsToUse.toString());
        }

        router.post(`/customer/bookings/${booking.id}/payment`, formData, {
            onSuccess: () => {
                toast.success('Payment Submitted!', {
                    description: 'Your payment is under review. We will confirm shortly.',
                });
            },
            onError: (errors) => {
                toast.error('Payment Failed', {
                    description: 'Please check the form and try again.',
                });
                console.error('Form errors:', errors);
            },
            onFinish: () => {
                setProcessing(false);
            },
        });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    return (
        <>
            <Head title="Payment - Star T&amp;T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <CustomerNavigation />

                {/* Main Content */}
                <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <Link
                            href={customer.bookings()}
                            className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                            <ArrowLeft className="mr-1 h-4 w-4" />
                            Back to My Bookings
                        </Link>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">Complete Payment</h1>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                            Complete your booking payment to confirm your tour reservation
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Payment Form */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Rewards Points Section */}
                                {userPoints > 0 && (
                                    <div className="rounded-lg bg-gradient-to-r from-yellow-50 to-amber-50 p-6 shadow-md dark:from-yellow-900/20 dark:to-amber-900/20">
                                        <div className="mb-4 flex items-center justify-between">
                                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Use Reward Points</h2>
                                            <div className="rounded-full bg-yellow-500 px-4 py-1 text-sm font-bold text-white">
                                                {userPoints} Points Available
                                            </div>
                                        </div>
                                        <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                                            You have <strong>{userPoints} reward points</strong>. Each point is worth{' '}
                                            <strong>{formatPrice(pointsValue)}</strong>. You can use up to{' '}
                                            <strong>{maxPointsCanUse} points</strong> for this booking.
                                        </p>

                                        <div className="space-y-4">
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    id="usePoints"
                                                    checked={usePoints}
                                                    onChange={(e) => {
                                                        setUsePoints(e.target.checked);
                                                        if (!e.target.checked) {
                                                            setPointsToUse(0);
                                                        }
                                                    }}
                                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                <label htmlFor="usePoints" className="text-sm font-medium text-gray-900 dark:text-white">
                                                    I want to use my reward points for this booking
                                                </label>
                                            </div>

                                            {usePoints && (
                                                <div className="space-y-3">
                                                    <div>
                                                        <Label htmlFor="pointsToUse">Points to Use (Max: {maxPointsCanUse})</Label>
                                                        <Input
                                                            id="pointsToUse"
                                                            type="number"
                                                            min="0"
                                                            max={maxPointsCanUse}
                                                            value={pointsToUse}
                                                            onChange={(e) => {
                                                                const value = parseInt(e.target.value) || 0;
                                                                setPointsToUse(Math.min(value, maxPointsCanUse));
                                                            }}
                                                            className="mt-1"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between rounded-lg bg-white p-3 dark:bg-gray-800">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">Points Discount:</span>
                                                        <span className="font-semibold text-green-600 dark:text-green-400">
                                                            -{formatPrice(pointsDiscount)}
                                                        </span>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => setPointsToUse(maxPointsCanUse)}
                                                        className="text-sm text-blue-600 hover:underline dark:text-blue-400"
                                                    >
                                                        Use Maximum Points
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Payment Method Selection */}
                                {finalPrice > 0 && (
                                    <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">Select Payment Method</h2>
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        {paymentMethods.map((method) => (
                                            <button
                                                key={method.id}
                                                type="button"
                                                onClick={() => setSelectedMethod(method.id)}
                                                className={`relative rounded-lg border-2 p-4 text-left transition-all ${
                                                    selectedMethod === method.id
                                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                                        : 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'
                                                }`}
                                            >
                                                <div className="flex items-center space-x-3">
                                                    <div className={`rounded-lg ${method.color} p-2 text-2xl text-white`}>{method.icon}</div>
                                                    <div className="flex-1">
                                                        <div className="font-semibold text-gray-900 dark:text-white">{method.name}</div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400">Mobile Payment</div>
                                                    </div>
                                                    {selectedMethod === method.id && <CheckCircle className="h-6 w-6 text-blue-600" />}
                                                </div>
                                            </button>
                                        ))}
                                        </div>
                                    </div>
                                )}

                                {/* Payment Instructions */}
                                {selectedPaymentMethod && finalPrice > 0 && (
                                    <div className="rounded-lg bg-blue-50 p-6 dark:bg-blue-900/20">
                                        <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Payment Instructions</h3>
                                        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
                                            <li>
                                                Open your <strong>{selectedPaymentMethod.name}</strong> app
                                            </li>
                                            <li>
                                                Transfer <strong>{formatPrice(finalPrice)}</strong> to:
                                            </li>
                                        </ol>
                                        <div className="mt-3 rounded-lg bg-white p-4 dark:bg-gray-800">
                                            <div className="space-y-2">
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">Account Number:</span>
                                                    <span className="font-semibold text-gray-900 dark:text-white">
                                                        {selectedPaymentMethod.accountNumber}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">Account Name:</span>
                                                    <span className="font-semibold text-gray-900 dark:text-white">
                                                        {selectedPaymentMethod.accountName}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <ol start={3} className="mt-3 list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
                                            <li>Take a screenshot of the successful transaction</li>
                                            <li>Upload the screenshot below</li>
                                        </ol>
                                    </div>
                                )}

                                {/* Payment Proof Upload */}
                                {selectedPaymentMethod && finalPrice > 0 && (
                                    <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">Upload Payment Proof</h2>
                                        <div>
                                            <Label htmlFor="payment_proof">Transaction Screenshot *</Label>
                                            <div className="mt-2">
                                                <div className="flex w-full items-center justify-center">
                                                    <label
                                                        htmlFor="payment_proof"
                                                        className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-800"
                                                    >
                                                        {previewUrl ? (
                                                            <div className="relative h-full w-full p-2">
                                                                <img
                                                                    src={previewUrl}
                                                                    alt="Payment proof preview"
                                                                    className="h-full w-full rounded object-contain"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                                <Upload className="mb-3 h-12 w-12 text-gray-500 dark:text-gray-400" />
                                                                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                                                </p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, JPEG (MAX. 5MB)</p>
                                                            </div>
                                                        )}
                                                        <Input
                                                            id="payment_proof"
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={handleFileChange}
                                                            className="hidden"
                                                            required={finalPrice > 0}
                                                        />
                                                    </label>
                                                </div>
                                                {errors?.payment_proof && <InputError message={errors.payment_proof} className="mt-1" />}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    disabled={processing || (finalPrice > 0 && !paymentProof)}
                                    className="w-full rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                                >
                                    {processing ? 'Processing...' : finalPrice === 0 ? 'Complete Booking with Points' : 'Submit Payment'}
                                </Button>
                            </form>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                                <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">Order Summary</h2>
                                <div className="space-y-4">
                                    {booking.tour.image && (
                                        <img
                                            src={`/storage/${booking.tour.image}`}
                                            alt={booking.tour.name}
                                            className="h-32 w-full rounded-lg object-cover"
                                        />
                                    )}
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{booking.tour.name}</h3>
                                        <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{booking.tour.description}</p>
                                    </div>
                                    <div className="border-t pt-4">
                                        <div className="mb-2 flex justify-between">
                                            <span className="text-gray-600 dark:text-gray-400">Tour Price</span>
                                            <span className="font-semibold text-gray-900 dark:text-white">{formatPrice(booking.total_prices)}</span>
                                        </div>
                                        {usePoints && pointsDiscount > 0 && (
                                            <>
                                                <div className="mb-2 flex justify-between text-green-600 dark:text-green-400">
                                                    <span>Points Discount ({pointsToUse} points)</span>
                                                    <span className="font-semibold">-{formatPrice(pointsDiscount)}</span>
                                                </div>
                                                <div className="my-2 border-t"></div>
                                            </>
                                        )}
                                        <div className="mt-2 flex justify-between border-t pt-2 text-lg font-bold">
                                            <span className="text-gray-900 dark:text-white">Total to Pay</span>
                                            <span className="text-blue-600 dark:text-blue-400">{formatPrice(finalPrice)}</span>
                                        </div>
                                        {finalPrice === 0 && usePoints && (
                                            <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                                                ✓ Fully paid with reward points!
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Toaster />
        </>
    );
}
