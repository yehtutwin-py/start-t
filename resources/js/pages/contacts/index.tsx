import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { 
    CheckCircle, 
    Eye, 
    Mail, 
    MailCheck, 
    MailOpen, 
    MoreHorizontal, 
    Trash2 
} from 'lucide-react';

interface Contact {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: 'new' | 'read' | 'replied';
    created_at: string;
}

interface ContactsPageProps {
    contacts: Contact[];
    stats: {
        total: number;
        new: number;
        read: number;
        replied: number;
    };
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
];

export default function ContactsIndexPage({ contacts, stats }: ContactsPageProps) {
    const handleDelete = (contactId: number, contactName: string) => {
        if (confirm(`Are you sure you want to delete the contact from ${contactName}?`)) {
            router.delete(`/contacts/${contactId}`, {
                onSuccess: () => {
                    toast.success('Contact deleted successfully!', {
                        description: `Contact from ${contactName} has been removed.`,
                    });
                },
                onError: () => {
                    toast.error('Failed to delete contact', {
                        description: 'An error occurred while trying to delete the contact.',
                    });
                },
            });
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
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
            <Head title="Contacts - Travel & Tour Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Contact Messages</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Manage customer inquiries and messages</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                                <Mail className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Messages</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                <MailOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">New</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.new}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900">
                                <MailCheck className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Read</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.read}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Replied</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.replied}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                    <div className="p-6">
                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Messages List</h2>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>From</TableHead>
                                        <TableHead>Subject</TableHead>
                                        <TableHead>Message</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Received</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {contacts.length > 0 ? (
                                        contacts.map((contact) => (
                                            <TableRow key={contact.id}>
                                                <TableCell className="font-medium">
                                                    <div>
                                                        <div className="font-semibold text-gray-900 dark:text-white">
                                                            {contact.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400">
                                                            {contact.email}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="max-w-xs truncate font-medium text-gray-900 dark:text-white">
                                                        {contact.subject}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="max-w-sm truncate text-sm text-gray-600 dark:text-gray-400">
                                                        {contact.message}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={getStatusColor(contact.status)}>
                                                        {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-sm text-gray-600 dark:text-gray-400">
                                                    {formatDate(contact.created_at)}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <button className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/contacts/${contact.id}`} className="flex items-center">
                                                                    <Eye className="mr-2 h-4 w-4" />
                                                                    View Details
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                className="text-red-600 dark:text-red-400"
                                                                onClick={() => handleDelete(contact.id, contact.name)}
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-8">
                                                <div className="flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                                                    <Mail className="h-12 w-12 mb-2" />
                                                    <p>No contact messages found</p>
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
