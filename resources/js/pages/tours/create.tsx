import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import tours from '@/routes/tours';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Image as ImageIcon, Save, Upload } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface TourType {
    id: number;
    name: string;
    slug: string;
}

interface Props extends SharedData {
    tourTypes: TourType[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Tours',
        href: tours.index().url,
    },
    {
        title: 'Create',
        href: tours.create().url,
    },
];

export default function CreateTour() {
    const { tourTypes } = usePage<Props>().props;
    const [selectedGalleryImages, setSelectedGalleryImages] = useState<FileList | null>(null);

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        name: '',
        description: '',
        start_date: '',
        end_date: '',
        price: '',
        capacity: '',
        points: '',
        tour_type: '',
        image: null as File | null,
        gallery_images: [] as File[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(tours.store().url, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Tour created successfully!', {
                    description: `${data.name} has been added to your tour packages.`,
                });
            },
            onError: () => {
                toast.error('Failed to create tour', {
                    description: 'Please check the form for errors and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Tour - Travel & Tour Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Tour</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Add a new tour package to your travel offerings</p>
                    </div>
                    <Link href={tours.index().url}>
                        <Button variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Tours
                        </Button>
                    </Link>
                </div>

                {/* Form Section */}
                <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Tour Information</h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Enter the details for the new tour package</p>
                    </div>

                    <div className="mx-auto max-w-2xl">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <Label htmlFor="name">Tour Name *</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        placeholder="e.g., Amazing Himalayan Adventure"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.name} className="mt-1" />
                                </div>

                                <div className="md:col-span-2">
                                    <Label htmlFor="description">Description *</Label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData('description', e.target.value)}
                                        required
                                        placeholder="Describe the tour experience, highlights, and what travelers can expect..."
                                        rows={4}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.description} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="tour_type">Tour Type *</Label>
                                    <Select onValueChange={(value) => setData('tour_type', value)} required>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Select tour type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {tourTypes.map((type) => (
                                                <SelectItem key={type.id} value={type.slug}>
                                                    {type.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.tour_type} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="capacity">Capacity *</Label>
                                    <Input
                                        id="capacity"
                                        type="number"
                                        value={data.capacity}
                                        onChange={(e) => setData('capacity', e.target.value)}
                                        required
                                        placeholder="Maximum number of participants"
                                        min="1"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.capacity} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="points">Points *</Label>
                                    <Input
                                        id="points"
                                        type="number"
                                        value={data.points}
                                        onChange={(e) => setData('points', e.target.value)}
                                        required
                                        placeholder="Reward points for this tour"
                                        min="0"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.points} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="start_date">Start Date *</Label>
                                    <Input
                                        id="start_date"
                                        type="date"
                                        value={data.start_date}
                                        onChange={(e) => setData('start_date', e.target.value)}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.start_date} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="end_date">End Date *</Label>
                                    <Input
                                        id="end_date"
                                        type="date"
                                        value={data.end_date}
                                        onChange={(e) => setData('end_date', e.target.value)}
                                        required
                                        min={data.start_date || new Date().toISOString().split('T')[0]}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.end_date} className="mt-1" />
                                </div>

                                <div className="md:col-span-2">
                                    <Label htmlFor="price">Price (USD) *</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        required
                                        placeholder="0.00"
                                        min="0"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.price} className="mt-1" />
                                </div>

                                <div className="md:col-span-2">
                                    <Label htmlFor="image">Tour Image</Label>
                                    <Input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setData('image', e.target.files?.[0] || null)}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.image} className="mt-1" />
                                    <p className="mt-1 text-sm text-gray-500">Upload an image for the tour (JPEG, PNG, JPG, GIF - Max: 2MB)</p>
                                </div>
                            </div>

                            {/* Gallery Images Section */}
                            <div className="border-t pt-6">
                                <div className="mb-4">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Gallery Images</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Add multiple images to showcase your tour</p>
                                </div>

                                <div>
                                    <Label htmlFor="gallery_images">Upload Gallery Images</Label>
                                    <div className="mt-2">
                                        <div className="flex w-full items-center justify-center">
                                            <label
                                                htmlFor="gallery_images"
                                                className="flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-800"
                                            >
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <Upload className="mb-2 h-8 w-8 text-gray-500 dark:text-gray-400" />
                                                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                                        <span className="font-semibold">Click to upload</span> or drag and drop
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, GIF (MAX. 2MB per image)</p>
                                                </div>
                                                <Input
                                                    id="gallery_images"
                                                    type="file"
                                                    accept="image/*"
                                                    multiple
                                                    onChange={(e) => {
                                                        setSelectedGalleryImages(e.target.files);
                                                        if (e.target.files) {
                                                            setData('gallery_images', Array.from(e.target.files));
                                                        }
                                                    }}
                                                    className="hidden"
                                                />
                                            </label>
                                        </div>
                                        {selectedGalleryImages && selectedGalleryImages.length > 0 && (
                                            <div className="mt-3">
                                                <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                                                    {selectedGalleryImages.length} file(s) selected:
                                                </p>
                                                <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
                                                    {Array.from(selectedGalleryImages).map((file, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center gap-2 rounded bg-gray-100 p-2 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                                                        >
                                                            <ImageIcon className="h-4 w-4 flex-shrink-0" />
                                                            <span className="truncate">{file.name}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">You can select multiple images at once</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-4 pt-4">
                                <Link href={tours.index().url}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>
                                <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'Creating...' : 'Create Tour'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
