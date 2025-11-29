import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage();
    
    const isActiveItem = (item: NavItem) => {
        const itemUrl = typeof item.href === 'string' ? item.href : item.href.url;
        const currentUrl = page.url;
        
        // Special case for dashboard root - only active if exactly on dashboard
        if (itemUrl === '/dashboard' || itemUrl === '/dashboard/') {
            return currentUrl === '/dashboard' || currentUrl === '/dashboard/';
        }
        
        // For other routes, check if current URL starts with the item URL
        return currentUrl.startsWith(itemUrl);
    };

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                            asChild
                            isActive={isActiveItem(item)}
                            tooltip={{ children: item.title }}
                        >
                            <Link href={item.href} prefetch>
                                {item.icon && <item.icon />}
                                <span>{item.title}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
