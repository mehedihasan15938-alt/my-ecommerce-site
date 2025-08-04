"use client";

import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Search, ShoppingCart, User, Menu, Heart, ChevronDown } from "lucide-react";
import React, { useState, useEffect, useRef } from 'react';
import { products, categories } from "@/lib/mock-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { ThemeToggle } from "../theme-toggle";


export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof products>([]);
  const [isPopoverOpen, setPopoverOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.length > 1) {
      const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
      setSuggestions(filtered);
      setPopoverOpen(true);
    } else {
      setSuggestions([]);
      setPopoverOpen(false);
    }
  }, [searchQuery]);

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
                <SheetDescription className="sr-only">
                    Site navigation links
                </SheetDescription>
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
            <Link href="/" className="hidden lg:flex items-center gap-2">
                <Image src="https://placehold.co/200x120.png" alt="Barakha Shop Ltd Logo" width={80} height={48} data-ai-hint="logo"/>
            <span className="font-bold text-2xl font-headline text-primary">Barakha Shop Ltd</span>
            </Link>
        </div>
        
        <Link href="/" className="lg:hidden flex items-center gap-2">
            <Image src="https://placehold.co/200x120.png" alt="Barakha Shop Ltd Logo" width={70} height={42} data-ai-hint="logo"/>
            <span className="font-bold text-xl font-headline text-primary">Barakha Shop Ltd</span>
        </Link>
        
        <div className="hidden lg:flex flex-grow max-w-xl mx-8" ref={searchRef}>
             <Popover open={isPopoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 flex items-center">
                        <Select defaultValue="all">
                            <SelectTrigger className="h-full bg-muted border-r-0 rounded-r-none w-[150px]">
                                <SelectValue placeholder="Categories" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                {categories.map(cat => <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                  <Input 
                    type="search" 
                    placeholder="Search for products..." 
                    className="pl-[160px] h-12 text-base"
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
                 <Button variant="ghost" className="flex-col h-auto p-1" asChild>
                    <Link href="/profile">
                    <User className="h-6 w-6" />
                    <span className="text-xs hidden md:block">Account</span>
                    </Link>
                </Button>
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
