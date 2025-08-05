
"use client";

import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Search, ShoppingCart, User, Menu, Heart, LogOut, Shield } from "lucide-react";
import React, { useState, useEffect, useRef } from 'react';
import { products as initialProducts } from "@/lib/mock-data";
import Image from "next/image";
import { ThemeToggle } from "../theme-toggle";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import type { User as FirebaseUser } from "firebase/auth";
import { app } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const PRODUCTS_STORAGE_KEY = 'barakha-shop-products';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof initialProducts>([]);
  const [products, setProducts] = useState(initialProducts);
  const [isPopoverOpen, setPopoverOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts(initialProducts);
      }
    } catch (error) {
      console.error("Failed to parse products from localStorage", error);
      setProducts(initialProducts);
    }

    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    const auth = getAuth(app);
    try {
      await auth.signOut();
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push('/');
    } catch (error) {
      console.error("Logout failed:", error);
      toast({
        title: "Logout Failed",
        description: "An error occurred while logging out.",
        variant: "destructive"
      });
    }
  };


  useEffect(() => {
    if (searchQuery.length > 1) {
      const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
      setSuggestions(filtered);
      setPopoverOpen(true);
    } else {
      setSuggestions([]);
      setPopoverOpen(false);
    }
  }, [searchQuery, products]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchRef]);


  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/categories", label: "Categories" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
                <Sheet>
                    <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                    <nav className="grid gap-6 text-lg font-medium mt-8">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-lg font-semibold"
                        >
                            <Image src="https://placehold.co/200x120.png" alt="Barakha Shop Ltd Logo" width={80} height={48} data-ai-hint="logo"/>
                            <span className="font-bold text-xl font-headline">Barakha Shop Ltd</span>
                        </Link>
                        {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                            {link.label}
                        </Link>
                        ))}
                    </nav>
                    </SheetContent>
                </Sheet>
                <Link href="/" className="flex items-center gap-2">
                    <Image src="https://placehold.co/200x120.png" alt="Barakha Shop Ltd Logo" width={80} height={48} data-ai-hint="logo"/>
                    <span className="font-bold text-2xl font-headline text-primary hidden md:inline">Barakha Shop Ltd</span>
                </Link>
            </div>
            
            <div className="hidden lg:flex flex-grow" ref={searchRef}>
                <Popover open={isPopoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger asChild>
                    <div className="relative w-full max-w-xl">
                    <Input 
                        type="search" 
                        placeholder="Search for products..." 
                        className="pl-4 pr-10 h-12 text-base"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 text-muted-foreground hover:bg-primary hover:text-primary-foreground">
                        <Search className="h-5 w-5" />
                    </Button>
                    </div>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] max-h-80 overflow-y-auto">
                    {suggestions.length > 0 ? (
                    <div className="space-y-2">
                        {suggestions.map(product => (
                        <Link href={`/products/${product.id}`} key={product.id} className="block p-2 hover:bg-accent rounded-md" onClick={() => {setPopoverOpen(false); setSearchQuery('');}}>
                            <p className="font-medium text-sm">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.category}</p>
                        </Link>
                        ))}
                    </div>
                    ) : (
                    <p className="text-sm text-center text-muted-foreground">No suggestions found.</p>
                    )}
                </PopoverContent>
                </Popover>
            </div>
        </div>


        <div className="flex items-center gap-2">
           <div className="flex items-center gap-2">
                <ThemeToggle />
                <Button variant="ghost" className="flex-col h-auto p-1">
                    <Heart className="h-6 w-6" />
                    <span className="text-xs hidden md:block">Wishlist</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto p-1" asChild>
                    <Link href="/checkout">
                    <ShoppingCart className="h-6 w-6" />
                    <span className="text-xs hidden md:block">Cart</span>
                    </Link>
                </Button>
                 <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex-col h-auto p-1">
                      <User className="h-6 w-6" />
                      <span className="text-xs hidden md:block">Account</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {user ? (
                      <>
                        <DropdownMenuItem asChild>
                          <Link href="/profile">Profile</Link>
                        </DropdownMenuItem>
                        {user.email === 'mehedihasan15939@gmail.com' && (
                            <DropdownMenuItem asChild>
                                <Link href="/admin"><Shield className="mr-2 h-4 w-4" />Admin</Link>
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>
                          <LogOut className="mr-2 h-4 w-4" />
                          <span>Logout</span>
                        </DropdownMenuItem>
                      </>
                    ) : (
                      <>
                        <DropdownMenuItem asChild>
                          <Link href="/login">Login</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/signup">Sign Up</Link>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
           </div>
        </div>
      </div>
       <nav className="hidden lg:flex items-center justify-center gap-6 text-sm font-medium bg-primary text-primary-foreground py-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
    </header>
  );
}

    