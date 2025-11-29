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
import { Plus, Pencil, Trash2, Megaphone, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface Tour {
  id: number;
  name: string;
}

interface Promotion {
  id: number;
  title: string;
  image: string | null;
  content: string;
  start_date: string;
  end_date: string;
  discount_percentage: number | null;
  discount_amount: number | null;
  tour_id: number | null;
  display_order: number;
  is_active: boolean;
  tour?: Tour;
  created_at: string;
}

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface Props {
  promotions: {
    data: Promotion[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLink[];
  };
}

const breadcrumbs = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Promotions', href: '/promotions' },
];

export default function PromotionsIndex({ promotions }: Props) {
  const handleDelete = (id: number, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      router.delete(`/promotions/${id}`, {
        preserveScroll: true,
        onSuccess: () => {
          toast.success('Promotion deleted successfully');
        },
        onError: () => {
          toast.error('Failed to delete promotion');
        },
      });
    }
  };

  const isCurrentlyActive = (promotion: Promotion) => {
    const now = new Date();
    const start = new Date(promotion.start_date);
    const end = new Date(promotion.end_date);
    return promotion.is_active && start <= now && end >= now;
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="py-12">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5" />
                  Promotions
                </CardTitle>
                <CardDescription>
                  Manage promotional campaigns and special offers
                </CardDescription>
              </div>
              <Button asChild>
                <Link href="/promotions/create">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Promotion
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Order</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Tour</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead className="w-24 text-center">Status</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {promotions.data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center text-muted-foreground">
                        No promotions found. Create your first promotion.
                      </TableCell>
                    </TableRow>
                  ) : (
                    promotions.data.map((promotion) => (
                      <TableRow key={promotion.id}>
                        <TableCell className="font-medium">{promotion.display_order}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {promotion.image && (
                              <img
                                src={`/storage/${promotion.image}`}
                                alt={promotion.title}
                                className="w-12 h-12 object-cover rounded"
                              />
                            )}
                            <div>
                              <div className="font-medium">{promotion.title}</div>
                              <div className="text-sm text-muted-foreground line-clamp-1">
                                {promotion.content.replace(/<[^>]*>/g, '').substring(0, 50)}...
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {promotion.tour ? (
                            <span className="text-sm">{promotion.tour.name}</span>
                          ) : (
                            <span className="text-sm text-muted-foreground">All Tours</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {promotion.discount_percentage && (
                            <Badge variant="secondary">{promotion.discount_percentage}% OFF</Badge>
                          )}
                          {promotion.discount_amount && (
                            <Badge variant="secondary">${promotion.discount_amount} OFF</Badge>
                          )}
                          {!promotion.discount_percentage && !promotion.discount_amount && (
                            <span className="text-sm text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="h-3 w-3" />
                            <span>{format(new Date(promotion.start_date), 'MMM dd')}</span>
                            <span>-</span>
                            <span>{format(new Date(promotion.end_date), 'MMM dd, yyyy')}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          {isCurrentlyActive(promotion) ? (
                            <Badge variant="default" className="bg-green-500">
                              Active
                            </Badge>
                          ) : promotion.is_active ? (
                            <Badge variant="secondary">Scheduled</Badge>
                          ) : (
                            <Badge variant="outline">Inactive</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                            >
                              <Link href={`/promotions/${promotion.id}/edit`}>
                                <Pencil className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(promotion.id, promotion.title)}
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

              {promotions.last_page > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                  {promotions.links.map((link, index) => (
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
