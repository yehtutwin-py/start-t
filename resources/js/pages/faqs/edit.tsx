import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import faqs from '@/routes/faqs';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

interface Faq {
    id: number;
    question: string;
    answer: string;
    order: number;
    is_active: boolean;
}

interface Props {
    faq: Faq;
}

export default function EditFaq({ faq }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
        {
            title: 'FAQs',
            href: faqs.index().url,
        },
        {
            title: 'Edit',
            href: faqs.edit(faq.id).url,
        },
    ];

    const { data, setData, put, processing, errors } = useForm({
        question: faq.question,
        answer: faq.answer,
        order: faq.order,
        is_active: faq.is_active,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(faqs.update(faq.id).url, {
            onSuccess: () => {
                toast.success('FAQ updated successfully!', {
                    description: 'The FAQ has been updated.',
                });
            },
            onError: () => {
                toast.error('Failed to update FAQ', {
                    description: 'Please check the form and try again.',
                });
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit FAQ - Travel & Tour Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit FAQ</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Update the frequently asked question</p>
                    </div>
                    <Link href={faqs.index().url}>
                        <Button variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to FAQs
                        </Button>
                    </Link>
                </div>

                {/* Form Section */}
                <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                    <div className="p-6">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <Label htmlFor="question">Question *</Label>
                                    <Input
                                        id="question"
                                        type="text"
                                        value={data.question}
                                        onChange={(e) => setData('question', e.target.value)}
                                        required
                                        placeholder="Enter the question"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.question} className="mt-1" />
                                </div>

                                <div className="md:col-span-2">
                                    <Label htmlFor="answer">Answer *</Label>
                                    <Textarea
                                        id="answer"
                                        value={data.answer}
                                        onChange={(e) => setData('answer', e.target.value)}
                                        required
                                        placeholder="Enter the answer"
                                        rows={6}
                                        className="mt-1"
                                    />
                                    <InputError message={errors.answer} className="mt-1" />
                                </div>

                                <div>
                                    <Label htmlFor="order">Display Order</Label>
                                    <Input
                                        id="order"
                                        type="number"
                                        value={data.order}
                                        onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                                        placeholder="0"
                                        min="0"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.order} className="mt-1" />
                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        Lower numbers appear first
                                    </p>
                                </div>

                                <div className="flex items-center pt-6">
                                    <Checkbox
                                        id="is_active"
                                        checked={data.is_active}
                                        onCheckedChange={(checked) => setData('is_active', checked === true)}
                                    />
                                    <Label htmlFor="is_active" className="ml-2 cursor-pointer font-normal">
                                        Active (visible to users)
                                    </Label>
                                </div>
                            </div>

                            <div className="flex justify-end gap-4 border-t pt-6">
                                <Link href={faqs.index().url}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>
                                <Button type="submit" disabled={processing}>
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'Updating...' : 'Update FAQ'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
