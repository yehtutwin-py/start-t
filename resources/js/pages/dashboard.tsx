import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import customers from '@/routes/customers';
import tours from '@/routes/tours';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { 
    Users, 
    Package, 
    TrendingUp, 
    DollarSign, 
    Calendar,
    MapPin,
    Eye,
    Plus
} from 'lucide-react';

interface Analytics {
    customers: {
        total: number;
        newThisMonth: number;
        byNationality: Record<string, number>;
        monthlyTrend: Array<{ month: string; count: number }>;
    };
    tours: {
        total: number;
        active: number;
        newThisMonth: number;
        byType: Record<string, number>;
        averagePrice: number;
        totalRevenue: number;
        upcoming: Array<{
            id: number;
            name: string;
            start_date: string;
            tour_type: string;
            price: number;
        }>;
        monthlyTrend: Array<{ month: string; count: number }>;
    };
}

interface DashboardProps {
    analytics: Analytics;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ analytics }: DashboardProps) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const getTourTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            'adventure': 'bg-orange-100 text-orange-800 border-orange-200',
            'cultural': 'bg-purple-100 text-purple-800 border-purple-200',
            'wildlife': 'bg-green-100 text-green-800 border-green-200',
            'beach': 'bg-blue-100 text-blue-800 border-blue-200',
            'mountain': 'bg-gray-100 text-gray-800 border-gray-200',
            'city': 'bg-yellow-100 text-yellow-800 border-yellow-200',
            'spiritual': 'bg-indigo-100 text-indigo-800 border-indigo-200',
            'food': 'bg-red-100 text-red-800 border-red-200',
        };
        return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - Travel & Tour Management" />
            
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Overview of your travel and tour business
                        </p>
                    </div>
                </div>

                {/* Key Metrics Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{analytics.customers.total}</div>
                            <p className="text-xs text-muted-foreground">
                                +{analytics.customers.newThisMonth} this month
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Tours</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{analytics.tours.total}</div>
                            <p className="text-xs text-muted-foreground">
                                {analytics.tours.active} active tours
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Average Tour Price</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(analytics.tours.averagePrice)}</div>
                            <p className="text-xs text-muted-foreground">
                                Total revenue: {formatCurrency(analytics.tours.totalRevenue)}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">This Month</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {analytics.customers.newThisMonth + analytics.tours.newThisMonth}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                New customers & tours
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Analytics Row */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Customer Analytics */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Customer Analytics
                            </CardTitle>
                            <CardDescription>
                                Insights into your customer base
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="text-sm font-medium mb-2">Top Nationalities</h4>
                                <div className="space-y-2">
                                    {Object.entries(analytics.customers.byNationality).slice(0, 5).map(([nationality, count]) => (
                                        <div key={nationality} className="flex items-center justify-between">
                                            <span className="text-sm">{nationality}</span>
                                            <Badge variant="secondary">{count}</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="pt-4">
                                <Link href={customers.index().url}>
                                    <Button variant="outline" size="sm" className="w-full">
                                        <Eye className="mr-2 h-4 w-4" />
                                        View All Customers
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Tour Analytics */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="h-5 w-5" />
                                Tour Analytics
                            </CardTitle>
                            <CardDescription>
                                Performance of your tour packages
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="text-sm font-medium mb-2">Tours by Type</h4>
                                <div className="space-y-2">
                                    {Object.entries(analytics.tours.byType).slice(0, 5).map(([type, count]) => (
                                        <div key={type} className="flex items-center justify-between">
                                            <Badge 
                                                variant="outline" 
                                                className={getTourTypeColor(type)}
                                            >
                                                {type.charAt(0).toUpperCase() + type.slice(1)}
                                            </Badge>
                                            <span className="text-sm font-medium">{count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="pt-4">
                                <Link href={tours.index().url}>
                                    <Button variant="outline" size="sm" className="w-full">
                                        <Eye className="mr-2 h-4 w-4" />
                                        View All Tours
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Upcoming Tours */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Upcoming Tours
                        </CardTitle>
                        <CardDescription>
                            Tours starting soon
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {analytics.tours.upcoming.length === 0 ? (
                            <div className="text-center py-6">
                                <p className="text-muted-foreground mb-4">No upcoming tours scheduled</p>
                                <Link href={tours.create().url}>
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Create New Tour
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {analytics.tours.upcoming.map((tour) => (
                                    <div key={tour.id} className="flex items-center justify-between p-3 border rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                                                <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium">{tour.name}</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Starts {formatDate(tour.start_date)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-medium">{formatCurrency(tour.price)}</div>
                                            <Badge 
                                                variant="outline" 
                                                className={getTourTypeColor(tour.tour_type)}
                                            >
                                                {tour.tour_type}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                                <div className="pt-2">
                                    <Link href={tours.index().url}>
                                        <Button variant="outline" size="sm" className="w-full">
                                            View All Tours
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
