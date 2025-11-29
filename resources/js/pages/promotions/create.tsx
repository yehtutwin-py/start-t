import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save, Megaphone, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

interface Tour {
    id: number;
    name: string;
}

interface Props {
    tours: Tour[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Promotions',
        href: '/promotions',
    },
    {
        title: 'Create',
        href: '/promotions/create',
    },
];

export default function CreatePromotion({ tours }: Props) {
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        content: '',
        start_date: '',
        end_date: '',
        discount_percentage: '',
        discount_amount: '',
        tour_id: '',
        display_order: 1,
        is_active: true,
        image: null as File | null,
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        
        post('/promotions', {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Promotion created successfully!');
            },
            onError: () => {
                toast.error('Failed to create promotion', {
                    description: 'Please check the form for errors and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <Megaphone className="h-6 w-6" />
                            Create New Promotion
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Add a new promotional campaign
                        </p>
                    </div>
                    <Link href="/promotions">
                        <Button variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Promotions
                        </Button>
                    </Link>
                </div>

                <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {/* Title */}
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="title">
                                    Title <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="title"
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className={errors.title ? 'border-red-500' : ''}
                                    placeholder="e.g., Summer Sale - 30% Off"
                                    required
                                />
                                {errors.title && (
                                    <p className="text-sm text-red-500">{errors.title}</p>
                                )}
                            </div>

                            {/* Image Upload */}
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="image">Promotion Image</Label>
                                <div className="flex items-center gap-4">
                                    <Input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className={errors.image ? 'border-red-500' : ''}
                                    />
                                    {imagePreview && (
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="w-20 h-20 object-cover rounded border"
                                        />
                                    )}
                                </div>
                                {errors.image && (
                                    <p className="text-sm text-red-500">{errors.image}</p>
                                )}
                            </div>

                            {/* Start Date */}
                            <div className="space-y-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    id="start_date"
                                    type="date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    className={errors.start_date ? 'border-red-500' : ''}
                                />
                                {errors.start_date && (
                                    <p className="text-sm text-red-500">{errors.start_date}</p>
                                )}
                            </div>

                            {/* End Date */}
                            <div className="space-y-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <Input
                                    id="end_date"
                                    type="date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    className={errors.end_date ? 'border-red-500' : ''}
                                />
                                {errors.end_date && (
                                    <p className="text-sm text-red-500">{errors.end_date}</p>
                                )}
                            </div>

                            {/* Discount Percentage */}
                            <div className="space-y-2">
                                <Label htmlFor="discount_percentage">Discount Percentage (%)</Label>
                                <Input
                                    id="discount_percentage"
                                    type="number"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    value={data.discount_percentage}
                                    onChange={(e) => setData('discount_percentage', e.target.value)}
                                    className={errors.discount_percentage ? 'border-red-500' : ''}
                                    placeholder="e.g., 30"
                                />
                                {errors.discount_percentage && (
                                    <p className="text-sm text-red-500">{errors.discount_percentage}</p>
                                )}
                            </div>

                            {/* Discount Amount */}
                            <div className="space-y-2">
                                <Label htmlFor="discount_amount">Discount Amount ($)</Label>
                                <Input
                                    id="discount_amount"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.discount_amount}
                                    onChange={(e) => setData('discount_amount', e.target.value)}
                                    className={errors.discount_amount ? 'border-red-500' : ''}
                                    placeholder="e.g., 100"
                                />
                                {errors.discount_amount && (
                                    <p className="text-sm text-red-500">{errors.discount_amount}</p>
                                )}
                            </div>

                            {/* Linked Tour */}
                            <div className="space-y-2">
                                <Label htmlFor="tour_id">Linked Tour (Optional)</Label>
                                <Select
                                    value={data.tour_id || 'all'}
                                    onValueChange={(value) => setData('tour_id', value === 'all' ? '' : value)}
                                >
                                    <SelectTrigger className={errors.tour_id ? 'border-red-500' : ''}>
                                        <SelectValue placeholder="Select tour or leave for all tours" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Tours</SelectItem>
                                        {tours.map((tour) => (
                                            <SelectItem key={tour.id} value={tour.id.toString()}>
                                                {tour.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.tour_id && (
                                    <p className="text-sm text-red-500">{errors.tour_id}</p>
                                )}
                            </div>

                            {/* Display Order */}
                            <div className="space-y-2">
                                <Label htmlFor="display_order">
                                    Display Order <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="display_order"
                                    type="number"
                                    min="0"
                                    value={data.display_order}
                                    onChange={(e) => setData('display_order', parseInt(e.target.value))}
                                    className={errors.display_order ? 'border-red-500' : ''}
                                    required
                                />
                                {errors.display_order && (
                                    <p className="text-sm text-red-500">{errors.display_order}</p>
                                )}
                            </div>

                            {/* Active Status */}
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="is_active">Status</Label>
                                <div className="flex items-center space-x-2 pt-2">
                                    <Checkbox
                                        id="is_active"
                                        checked={data.is_active}
                                        onCheckedChange={(checked) => setData('is_active', checked as boolean)}
                                    />
                                    <label
                                        htmlFor="is_active"
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        Active (promotion will be visible during the specified period)
                                    </label>
                                </div>
                                {errors.is_active && (
                                    <p className="text-sm text-red-500">{errors.is_active}</p>
                                )}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-2">
                            <Label htmlFor="content">
                                Content <span className="text-red-500">*</span>
                            </Label>
                            <Textarea
                                id="content"
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                className={errors.content ? 'border-red-500' : ''}
                                placeholder="Promotion details and terms..."
                                rows={8}
                                required
                            />
                            <p className="text-xs text-muted-foreground">
                                You can use simple HTML tags for formatting (e.g., &lt;strong&gt;, &lt;em&gt;, &lt;br&gt;)
                            </p>
                            {errors.content && (
                                <p className="text-sm text-red-500">{errors.content}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-4">
                            <Link href="/promotions">
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                {processing ? 'Creating...' : 'Create Promotion'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
