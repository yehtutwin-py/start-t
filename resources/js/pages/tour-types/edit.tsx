import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import AppLayout from '@/layouts/app-layout';
import tourTypes from '@/routes/tour-types';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save, Tag } from 'lucide-react';
import { toast } from 'sonner';

interface TourType {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    icon: string;
    color: string;
    is_active: boolean;
    order: number;
}

interface Props {
    tourType: TourType;
}

const colorOptions = [
    { value: 'blue', label: 'Blue' },
    { value: 'green', label: 'Green' },
    { value: 'red', label: 'Red' },
    { value: 'yellow', label: 'Yellow' },
    { value: 'purple', label: 'Purple' },
    { value: 'orange', label: 'Orange' },
    { value: 'indigo', label: 'Indigo' },
    { value: 'gray', label: 'Gray' },
];

export default function EditTourType({ tourType }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
        {
            title: 'Tour Types',
            href: tourTypes.index().url,
        },
        {
            title: 'Edit',
            href: tourTypes.edit(tourType.id).url,
        },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: tourType.name,
        description: tourType.description || '',
        icon: tourType.icon || '',
        color: tourType.color,
        is_active: tourType.is_active,
        order: tourType.order,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        
        put(tourTypes.update(tourType.id).url, {
            onSuccess: () => {
                toast.success('Tour type updated successfully!');
            },
            onError: () => {
                toast.error('Failed to update tour type', {
                    description: 'Please check the form for errors and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <Tag className="h-6 w-6" />
                            Edit Tour Type
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Update tour type details
                        </p>
                    </div>
                    <Link href={tourTypes.index().url}>
                        <Button variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Tour Types
                        </Button>
                    </Link>
                </div>

                {/* Form Section */}
                <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {/* Name */}
                            <div className="space-y-2">
                                <Label htmlFor="name">
                                    Name <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className={errors.name ? 'border-red-500' : ''}
                                    placeholder="e.g., Adventure, Cultural, Wildlife"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-500">{errors.name}</p>
                                )}
                                <p className="text-xs text-gray-500">
                                    Slug: {tourType.slug}
                                </p>
                            </div>

                            {/* Color */}
                            <div className="space-y-2">
                                <Label htmlFor="color">
                                    Color <span className="text-red-500">*</span>
                                </Label>
                                <Select
                                    value={data.color}
                                    onValueChange={(value) => setData('color', value)}
                                >
                                    <SelectTrigger className={errors.color ? 'border-red-500' : ''}>
                                        <SelectValue placeholder="Select color" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {colorOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-4 h-4 rounded-full bg-${option.value}-500`}></div>
                                                    {option.label}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.color && (
                                    <p className="text-sm text-red-500">{errors.color}</p>
                                )}
                            </div>

                            {/* Icon */}
                            <div className="space-y-2">
                                <Label htmlFor="icon">
                                    Icon <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="icon"
                                    type="text"
                                    value={data.icon}
                                    onChange={(e) => setData('icon', e.target.value)}
                                    className={errors.icon ? 'border-red-500' : ''}
                                    placeholder="e.g., Mountain, Camera, Plane"
                                    required
                                />
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Enter a Lucide icon name (e.g., Mountain, Camera, Plane, Star)
                                </p>
                                {errors.icon && (
                                    <p className="text-sm text-red-500">{errors.icon}</p>
                                )}
                            </div>

                            {/* Order */}
                            <div className="space-y-2">
                                <Label htmlFor="order">
                                    Display Order <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="order"
                                    type="number"
                                    min="1"
                                    value={data.order}
                                    onChange={(e) => setData('order', parseInt(e.target.value))}
                                    className={errors.order ? 'border-red-500' : ''}
                                    required
                                />
                                {errors.order && (
                                    <p className="text-sm text-red-500">{errors.order}</p>
                                )}
                            </div>

                            {/* Active Status */}
                            <div className="space-y-2">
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
                                        Active (users can select this type)
                                    </label>
                                </div>
                                {errors.is_active && (
                                    <p className="text-sm text-red-500">{errors.is_active}</p>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className={errors.description ? 'border-red-500' : ''}
                                placeholder="Brief description of this tour type..."
                                rows={4}
                            />
                            {errors.description && (
                                <p className="text-sm text-red-500">{errors.description}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-4">
                            <Link href={tourTypes.index().url}>
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                {processing ? 'Updating...' : 'Update Tour Type'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
