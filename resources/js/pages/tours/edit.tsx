import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import tours from '@/routes/tours';
import { dashboard } from '@/routes';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { ArrowLeft, Save, X, Upload, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

interface GalleryImage {
    id: number;
    image_path: string;
    caption?: string;
    order: number;
}

interface Tour {
    id: number;
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    price: number;
    capacity: number;
    points: number;
    tour_type: string;
    image?: string;
    gallery_images?: GalleryImage[];
}

interface TourType {
    id: number;
    name: string;
    slug: string;
}

interface Props extends SharedData {
    tour: Tour;
    tourTypes: TourType[];
}

export default function EditTour({ tour, tourTypes }: Props) {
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
            title: 'Edit',
            href: tours.edit(tour.id).url,
        },
    ];

    const [selectedGalleryImages, setSelectedGalleryImages] = useState<FileList | null>(null);
    const [removeGalleryImages, setRemoveGalleryImages] = useState<number[]>([]);

    const { data, setData, post, processing, errors } = useForm({
        name: tour.name,
        description: tour.description,
        start_date: tour.start_date.split(' ')[0], // Extract date part
        end_date: tour.end_date.split(' ')[0], // Extract date part
        price: tour.price.toString(),
        capacity: tour.capacity.toString(),
        points: tour.points.toString(),
        tour_type: tour.tour_type,
        image: null as File | null,
        _method: 'PUT',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Create FormData to handle file uploads
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('name', data.name);
        formData.append('description', data.description);
        formData.append('start_date', data.start_date);
        formData.append('end_date', data.end_date);
        formData.append('price', data.price);
        formData.append('capacity', data.capacity);
        formData.append('points', data.points);
        formData.append('tour_type', data.tour_type);
        
        if (data.image) {
            formData.append('image', data.image);
        }
        
        // Add gallery images
        if (selectedGalleryImages) {
            Array.from(selectedGalleryImages).forEach((file, index) => {
                formData.append(`gallery_images[${index}]`, file);
            });
        }
        
        // Add images to remove
        removeGalleryImages.forEach((id, index) => {
            formData.append(`remove_gallery_images[${index}]`, id.toString());
        });
        
        router.post(tours.update(tour.id).url, formData, {
            onSuccess: () => {
                toast.success('Tour updated successfully!', {
                    description: `${data.name} has been updated.`,
                });
                setSelectedGalleryImages(null);
                setRemoveGalleryImages([]);
            },
            onError: (errors) => {
                toast.error('Failed to update tour', {
                    description: 'Please check the form for errors and try again.',
                });
                console.error('Form errors:', errors);
            },
        });
    };

    const toggleRemoveGalleryImage = (imageId: number) => {
        setRemoveGalleryImages(prev => 
            prev.includes(imageId) 
                ? prev.filter(id => id !== imageId)
                : [...prev, imageId]
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Tour - Travel & Tour Management" />
            
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Edit Tour
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Update the details for this tour package
                        </p>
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
                        <p className="text-sm text-gray-600 dark:text-gray-400">Update the information for this tour package</p>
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
                                    <Select value={data.tour_type} onValueChange={(value) => setData('tour_type', value)} required>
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
                                    <Label htmlFor="start_date">Start Date</Label>
                                    <Input
                                        id="start_date"
                                        type="date"
                                        value={data.start_date}
                                        onChange={(e) => setData('start_date', e.target.value)}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.start_date} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="end_date">End Date</Label>
                                    <Input
                                        id="end_date"
                                        type="date"
                                        value={data.end_date}
                                        onChange={(e) => setData('end_date', e.target.value)}
                                        min={data.start_date || undefined}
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
                                    {tour.image && (
                                        <div className="mt-1 mb-2">
                                            <img 
                                                src={`/storage/${tour.image}`} 
                                                alt={tour.name}
                                                className="w-32 h-20 object-cover rounded-lg border"
                                            />
                                            <p className="text-sm text-gray-500 mt-1">Current image</p>
                                        </div>
                                    )}
                                    <Input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setData('image', e.target.files?.[0] || null)}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.image} className="mt-1" />
                                    <p className="mt-1 text-sm text-gray-500">Upload a new image for the tour (JPEG, PNG, JPG, GIF - Max: 2MB)</p>
                                </div>
                            </div>

                            {/* Gallery Images Section */}
                            <div className="border-t pt-6">
                                <div className="mb-4">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Gallery Images</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Manage tour gallery images</p>
                                </div>

                                {/* Existing Gallery Images */}
                                {tour.gallery_images && tour.gallery_images.length > 0 && (
                                    <div className="mb-6">
                                        <Label className="mb-3 block">Current Gallery Images</Label>
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                            {tour.gallery_images.map((image) => (
                                                <div 
                                                    key={image.id} 
                                                    className={`relative group rounded-lg overflow-hidden border-2 transition-all ${
                                                        removeGalleryImages.includes(image.id) 
                                                            ? 'border-red-500 opacity-50' 
                                                            : 'border-gray-200 dark:border-gray-700'
                                                    }`}
                                                >
                                                    <img 
                                                        src={`/storage/${image.image_path}`} 
                                                        alt={`Gallery image ${image.order + 1}`}
                                                        className="w-full h-32 object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleRemoveGalleryImage(image.id)}
                                                        className={`absolute top-2 right-2 p-1 rounded-full transition-all ${
                                                            removeGalleryImages.includes(image.id)
                                                                ? 'bg-red-500 text-white'
                                                                : 'bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white'
                                                        }`}
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </button>
                                                    {removeGalleryImages.includes(image.id) && (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                                            <span className="text-white text-sm font-medium">Will be removed</span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Add New Gallery Images */}
                                <div>
                                    <Label htmlFor="gallery_images">Add New Gallery Images</Label>
                                    <div className="mt-2">
                                        <div className="flex items-center justify-center w-full">
                                            <label 
                                                htmlFor="gallery_images" 
                                                className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500"
                                            >
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <Upload className="w-8 h-8 mb-2 text-gray-500 dark:text-gray-400" />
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
                                                    onChange={(e) => setSelectedGalleryImages(e.target.files)}
                                                    className="hidden"
                                                />
                                            </label>
                                        </div>
                                        {selectedGalleryImages && selectedGalleryImages.length > 0 && (
                                            <div className="mt-3">
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                    {selectedGalleryImages.length} file(s) selected:
                                                </p>
                                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                                                    {Array.from(selectedGalleryImages).map((file, index) => (
                                                        <div key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 p-2 rounded">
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
                                <Link href={tours.show(tour.id).url}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>
                                <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'Updating...' : 'Update Tour'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
