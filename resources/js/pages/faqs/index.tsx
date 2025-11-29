import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import faqs from '@/routes/faqs';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { CircleHelp, Edit, MoreHorizontal, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Faq {
    id: number;
    question: string;
    answer: string;
    order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

interface Props extends SharedData {
    faqs: Faq[];
}

export default function FaqsIndex({ faqs: faqsList }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
        {
            title: 'FAQs',
            href: faqs.index().url,
        },
    ];

    const handleDelete = (id: number, question: string) => {
        if (confirm(`Are you sure you want to delete: "${question}"?`)) {
            router.delete(faqs.destroy(id).url, {
                onSuccess: () => {
                    toast.success('FAQ deleted successfully!', {
                        description: 'The FAQ has been removed.',
                    });
                },
                onError: () => {
                    toast.error('Failed to delete FAQ', {
                        description: 'An error occurred while trying to delete the FAQ.',
                    });
                },
            });
        }
    };

    const getStatusColor = (isActive: boolean) => {
        return isActive
            ? 'bg-green-100 text-green-800 border-green-200'
            : 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const getActiveCount = () => {
        return faqsList.filter(faq => faq.is_active).length;
    };

    const getInactiveCount = () => {
        return faqsList.filter(faq => !faq.is_active).length;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="FAQs - Travel & Tour Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">FAQ Management</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Manage frequently asked questions</p>
                    </div>
                    <Link href={faqs.create().url}>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add FAQ
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <CircleHelp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total FAQs</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{faqsList.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                <Plus className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{getActiveCount()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-700">
                                <CircleHelp className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Inactive</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{getInactiveCount()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                    <div className="p-6">
                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">FAQs List</h2>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-20">Order</TableHead>
                                        <TableHead>Question</TableHead>
                                        <TableHead>Answer</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {faqsList.length > 0 ? (
                                        faqsList.map((faq) => (
                                            <TableRow key={faq.id}>
                                                <TableCell className="font-medium">
                                                    {faq.order}
                                                </TableCell>
                                                <TableCell className="font-medium">
                                                    <div className="max-w-xs truncate text-gray-900 dark:text-white">
                                                        {faq.question}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="max-w-md truncate text-sm text-gray-500 dark:text-gray-400">
                                                        {faq.answer}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge 
                                                        variant="outline" 
                                                        className={getStatusColor(faq.is_active)}
                                                    >
                                                        {faq.is_active ? 'Active' : 'Inactive'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <span className="sr-only">Open menu</span>
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem asChild>
                                                                <Link href={faqs.edit(faq.id).url} className="flex items-center">
                                                                    <Edit className="mr-2 h-4 w-4" />
                                                                    Edit FAQ
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => handleDelete(faq.id, faq.question)}
                                                                className="text-red-600"
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" />
                                                                Delete FAQ
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center py-8">
                                                <div className="flex flex-col items-center gap-2">
                                                    <CircleHelp className="h-8 w-8 text-gray-400" />
                                                    <p className="text-gray-500 dark:text-gray-400">No FAQs found</p>
                                                    <p className="text-sm text-gray-400 dark:text-gray-500">
                                                        Create your first FAQ to get started
                                                    </p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
