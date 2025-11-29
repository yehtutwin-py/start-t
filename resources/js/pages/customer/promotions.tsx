import { Head, Link, usePage } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CustomerNavigation } from '@/components/customer-navigation';
import { Megaphone, Calendar, Tag, ExternalLink, Plane } from 'lucide-react';
import { format } from 'date-fns';
import { type SharedData } from '@/types';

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
    tour?: Tour;
}

interface Props extends SharedData {
    promotions: Promotion[];
}

export default function CustomerPromotions() {
    const { auth, promotions } = usePage<Props>().props;
    return (
        <>
            <Head title="Promotions - Star T&T Travels">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Navigation */}
                <CustomerNavigation />

                {/* Hero Section */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <Megaphone className="h-16 w-16 mx-auto mb-4" />
                            <h1 className="text-4xl font-bold mb-4">Special Promotions</h1>
                            <p className="text-xl text-blue-100">
                                Exclusive deals and offers just for you!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Promotions Grid */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {promotions.length === 0 ? (
                        <Card>
                            <CardContent className="py-12">
                                <div className="text-center text-muted-foreground">
                                    <Megaphone className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                    <p className="text-lg">No active promotions at the moment.</p>
                                    <p className="text-sm mt-2">Check back soon for exciting deals!</p>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {promotions.map((promotion) => (
                                <Card key={promotion.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                    {promotion.image && (
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={`/storage/${promotion.image}`}
                                                alt={promotion.title}
                                                className="w-full h-full object-cover"
                                            />
                                            {(promotion.discount_percentage || promotion.discount_amount) && (
                                                <div className="absolute top-4 right-4">
                                                    {promotion.discount_percentage && (
                                                        <Badge className="bg-red-500 text-white text-lg px-4 py-2">
                                                            {promotion.discount_percentage}% OFF
                                                        </Badge>
                                                    )}
                                                    {promotion.discount_amount && (
                                                        <Badge className="bg-red-500 text-white text-lg px-4 py-2">
                                                            ${promotion.discount_amount} OFF
                                                        </Badge>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    <CardHeader>
                                        <CardTitle className="flex items-start justify-between">
                                            <span>{promotion.title}</span>
                                        </CardTitle>
                                        <CardDescription className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>
                                                {format(new Date(promotion.start_date), 'MMM dd')} - {format(new Date(promotion.end_date), 'MMM dd, yyyy')}
                                            </span>
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div
                                            className="text-sm text-gray-600 mb-4 line-clamp-3"
                                            dangerouslySetInnerHTML={{ __html: promotion.content }}
                                        />
                                        
                                        {promotion.tour && (
                                            <div className="flex items-center gap-2 mb-4">
                                                <Tag className="h-4 w-4 text-blue-600" />
                                                <span className="text-sm font-medium text-blue-600">
                                                    {promotion.tour.name}
                                                </span>
                                            </div>
                                        )}

                                        <Button
                                            asChild
                                            className="w-full"
                                        >
                                            {promotion.tour ? (
                                                <Link href={`/customer/tours/${promotion.tour_id}`}>
                                                    View Tour
                                                    <ExternalLink className="ml-2 h-4 w-4" />
                                                </Link>
                                            ) : (
                                                <Link href="/customer/tours">
                                                    Browse All Tours
                                                    <ExternalLink className="ml-2 h-4 w-4" />
                                                </Link>
                                            )}
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="bg-gray-900 dark:bg-black">
                    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Plane className="h-6 w-6 text-blue-400" />
                                <span className="text-lg font-bold text-white">Star T&T Travels</span>
                            </div>
                            <p className="text-sm text-gray-400">© 2025 Star T&T Travels. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
