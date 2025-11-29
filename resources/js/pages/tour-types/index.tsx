import AppLayout from '@/layouts/app-layout';
import { Link, router } from '@inertiajs/react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Tag } from 'lucide-react';
import { toast } from 'sonner';
import tourTypes from '@/routes/tour-types';

interface TourType {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string;
  color: string;
  is_active: boolean;
  order: number;
  tours_count: number;
  created_at: string;
  updated_at: string;
}

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface Props {
  tourTypes: {
    data: TourType[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLink[];
  };
}

const colorClasses: Record<string, string> = {
  orange: 'bg-orange-500',
  purple: 'bg-purple-500',
  green: 'bg-green-500',
  blue: 'bg-blue-500',
  gray: 'bg-gray-500',
  yellow: 'bg-yellow-500',
  indigo: 'bg-indigo-500',
  red: 'bg-red-500',
};

const breadcrumbs = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Tour Types', href: tourTypes.index().url },
];

export default function TourTypesIndex({ tourTypes: tourTypesData }: Props) {
  const handleDelete = (id: number, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      router.delete(tourTypes.destroy(id).url, {
        preserveScroll: true,
        onSuccess: () => {
          toast.success('Tour type deleted successfully');
        },
        onError: () => {
          toast.error('Failed to delete tour type');
        },
      });
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Tour Types
                </CardTitle>
                <CardDescription>
                  Manage tour categories and types
                </CardDescription>
              </div>
              <Button asChild>
                <Link href={tourTypes.create().url}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tour Type
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Order</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-24">Color</TableHead>
                    <TableHead className="w-24 text-center">Tours</TableHead>
                    <TableHead className="w-24 text-center">Status</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tourTypesData.data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center text-muted-foreground">
                        No tour types found. Create your first tour type.
                      </TableCell>
                    </TableRow>
                  ) : (
                    tourTypesData.data.map((type) => (
                      <TableRow key={type.id}>
                        <TableCell className="font-medium">{type.order}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${
                                colorClasses[type.color] || 'bg-gray-500'
                              }`}
                            >
                              <Tag className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="font-medium">{type.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {type.slug}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {type.description || '-'}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`${colorClasses[type.color] || 'bg-gray-500'} text-white border-0`}
                          >
                            {type.color}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="secondary">{type.tours_count}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {type.is_active ? (
                            <Badge variant="default" className="bg-green-500">
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Inactive</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                            >
                              <Link href={tourTypes.edit(type.id).url}>
                                <Pencil className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={type.tours_count > 0}
                              onClick={() => handleDelete(type.id, type.name)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

              {tourTypesData.last_page > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                  {tourTypesData.links.map((link, index) => (
                    <Button
                      key={index}
                      variant={link.active ? 'default' : 'outline'}
                      size="sm"
                      disabled={!link.url}
                      onClick={() => link.url && router.visit(link.url)}
                      dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
