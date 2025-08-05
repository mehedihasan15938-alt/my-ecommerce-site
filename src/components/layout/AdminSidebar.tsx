
"use client";

import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Bell, Home, ShoppingCart, Users, Package, Settings, BarChart3, Bot, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";


const navLinks = [
    { href: "/admin", label: "Dashboard", icon: Home },
    { href: "/admin/products", label: "Products", icon: ShoppingCart },
    { href: "/admin/orders", label: "Orders", icon: Package },
    { href: "/admin/banners", label: "Banners", icon: ImageIcon },
    { href: "/admin/customers", label: "Customers", icon: Users },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/admin/ai-tools", label: "AI Tools", icon: Bot },
]

export function AdminSidebar() {
    const pathname = usePathname();

    const isCurrentPage = (href: string) => {
        if (href === "/admin") {
            return pathname === href;
        }
        return pathname.startsWith(href);
    }

    return (
        <div className="hidden border-r bg-card lg:block w-72">
            <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex h-20 items-center border-b px-6">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <Image src="https://placehold.co/200x120.png" alt="Barakha Shop Ltd Logo" width={40} height={24} data-ai-hint="logo"/>
                        <span className="font-headline text-xl">Admin Panel</span>
                    </Link>
                    <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
                        <Bell className="h-4 w-4" />
                        <span className="sr-only">Toggle notifications</span>
                    </Button>
                </div>
                <div className="flex-1 overflow-auto py-2">
                    <nav className="grid items-start px-4 text-sm font-medium">
                        {navLinks.map((link) => (
                             <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                    isCurrentPage(link.href) && "bg-muted text-primary"
                                )}
                            >
                                <link.icon className="h-4 w-4" />
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="mt-auto p-4 border-t">
                     <Link
                        href="/settings"
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                    >
                        <Settings className="h-4 w-4" />
                        Settings
                    </Link>
                </div>
            </div>
        </div>
    );
}

