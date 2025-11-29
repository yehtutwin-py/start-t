import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, CheckCircle, Mail, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Contact {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: 'new' | 'read' | 'replied';
    created_at: string;
}

interface ContactShowPageProps {
    contact: Contact;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Contacts',
        href: '/contacts',
    },
    {
        title: 'View Message',
        href: '#',
    },
];

export default function ContactShowPage({ contact }: ContactShowPageProps) {
    const { data, setData, patch, processing } = useForm({
        status: contact.status,
    });

    const handleStatusUpdate = () => {
        patch(`/contacts/${contact.id}`, {
            onSuccess: () => {
                toast.success('Status updated successfully!');
            },
            onError: () => {
                toast.error('Failed to update status');
            },
        });
    };

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete this message from ${contact.name}?`)) {
            router.delete(`/contacts/${contact.id}`, {
                onSuccess: () => {
                    toast.success('Contact deleted successfully!');
                    router.visit('/contacts');
                },
                onError: () => {
                    toast.error('Failed to delete contact');
                },
            });
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            new: 'bg-blue-100 text-blue-800 border-blue-200',
            read: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            replied: 'bg-green-100 text-green-800 border-green-200',
        };
        return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Contact - ${contact.name}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => router.visit('/contacts')}
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Contact Message</h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                View and manage contact message
                            </p>
                        </div>
                    </div>
                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Message
                    </Button>
                </div>

                {/* Contact Details Card */}
                <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                    <div className="border-b p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900">
                                    <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        {contact.subject}
                                    </h2>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Received on {formatDate(contact.created_at)}
                                    </p>
                                </div>
                            </div>
                            <Badge variant="outline" className={getStatusColor(contact.status)}>
                                {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                            </Badge>
                        </div>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Sender Information */}
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                    Name
                                </label>
                                <p className="mt-1 text-base font-medium text-gray-900 dark:text-white">
                                    {contact.name}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                    Email
                                </label>
                                <p className="mt-1 text-base font-medium text-gray-900 dark:text-white">
                                    <a 
                                        href={`mailto:${contact.email}`}
                                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
                                    >
                                        {contact.email}
                                    </a>
                                </p>
                            </div>
                        </div>

                        {/* Message */}
                        <div>
                            <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Message
                            </label>
                            <div className="mt-2 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
                                <p className="whitespace-pre-line text-gray-900 dark:text-white">
                                    {contact.message}
                                </p>
                            </div>
                        </div>

                        {/* Status Update */}
                        <div className="border-t pt-6">
                            <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Update Status
                            </label>
                            <div className="mt-2 flex items-center gap-4">
                                <Select
                                    value={data.status}
                                    onValueChange={(value) => setData('status', value as 'new' | 'read' | 'replied')}
                                >
                                    <SelectTrigger className="w-48">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="new">New</SelectItem>
                                        <SelectItem value="read">Read</SelectItem>
                                        <SelectItem value="replied">Replied</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Button
                                    onClick={handleStatusUpdate}
                                    disabled={processing || data.status === contact.status}
                                >
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    {processing ? 'Updating...' : 'Update Status'}
                                </Button>
                            </div>
                        </div>

                        {/* Quick Reply */}
                        <div className="border-t pt-6">
                            <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Quick Reply
                            </label>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Reply directly via email:
                            </p>
                            <Button
                                className="mt-2"
                                onClick={() => window.location.href = `mailto:${contact.email}?subject=Re: ${contact.subject}`}
                            >
                                <Mail className="mr-2 h-4 w-4" />
                                Reply via Email
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
