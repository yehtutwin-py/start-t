import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import bookings from '@/routes/bookings';
import customers from '@/routes/customers';
import employees from '@/routes/employees';
import faqs from '@/routes/faqs';
import tours from '@/routes/tours';
import tourTypes from '@/routes/tour-types';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { CircleHelp, LayoutGrid, Megaphone, MessageSquare, Package, Tag, User2, User2Icon } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Customers',
        href: customers.index(),
        icon: User2Icon,
    },
    {
        title: 'Employees',
        href: employees.index(),
        icon: User2,
    },
    {
        title: 'Tours',
        href: tours.index(),
        icon: Package,
    },
    {
        title: 'Tour Types',
        href: tourTypes.index(),
        icon: Tag,
    },
    {
        title: 'Promotions',
        href: '/promotions',
        icon: Megaphone,
    },
    {
        title: 'Bookings',
        href: bookings.index(),
        icon: Megaphone,
    },
    {
        title: 'FAQs',
        href: faqs.index(),
        icon: CircleHelp,
    },
    {
        title: 'Contacts',
        href: '/contacts',
        icon: MessageSquare,
    },
];

const footerNavItems: NavItem[] = [
    // {
    //     title: 'Repository',
    //     href: 'https://github.com/laravel/react-starter-kit',
    //     icon: Folder,
    // },
    // {
    //     title: 'Documentation',
    //     href: 'https://laravel.com/docs/starter-kits#react',
    //     icon: BookOpen,
    // }
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
