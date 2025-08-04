"use client";

import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Search, ShoppingCart, User, Menu, Heart } from "lucide-react";
import React, { useState, useEffect, useRef } from 'react';
import { products } from "@/lib/mock-data";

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
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="h-8 w-8 text-primary">
            <path fill="currentColor" d="M50,5.3c-24.7,0-44.7,20-44.7,44.7s20,44.7,44.7,44.7s44.7-20,44.7-44.7S74.7,5.3,50,5.3z M71.2,50 c0,11.7-9.5,21.2-21.2,21.2S28.8,61.7,28.8,50S38.3,28.8,50,28.8S71.2,38.3,71.2,50z"/>
            <path fill="var(--background)" d="M50,14.7c-19.5,0-35.3,15.8-35.3,35.3s15.8,35.3,35.3,35.3s35.3-15.8,35.3-35.3S69.5,14.7,50,14.7z M50,71.2 C38.3,71.2,28.8,61.7,28.8,50S38.3,28.8,50,28.8S71.2,38.3,71.2,50S61.7,71.2,50,71.2z"/>
            <text x="50" y="60" fontFamily="'Poppins', sans-serif" fontSize="30" fill="currentColor" textAnchor="middle" fontWeight="bold">B</text>
          </svg>
          <span className="font-bold text-xl font-headline">Barakha Shop Ltd</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-foreground/80 transition-colors hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:block relative" ref={searchRef}>
            <Popover open={isPopoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <div className="relative">
                  <Input 
                    type="search" 
                    placeholder="Search products..." 
                    className="pr-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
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
          <Button variant="ghost" size="icon" asChild>
            <Link href="/profile">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon">
            <Heart className="h-5 w-5" />
            <span className="sr-only">Wishlist</span>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/checkout">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Cart</span>
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                 <Link
                    href="/"
                    className="flex items-center gap-2 text-lg font-semibold"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="h-8 w-8 text-primary">
                      <path fill="currentColor" d="M50,5.3c-24.7,0-44.7,20-44.7,44.7s20,44.7,44.7,44.7s44.7-20,44.7-44.7S74.7,5.3,50,5.3z M71.2,50 c0,11.7-9.5,21.2-21.2,21.2S28.8,61.7,28.8,50S38.3,28.8,50,28.8S71.2,38.3,71.2,50z"/>
                      <path fill="var(--background)" d="M50,14.7c-19.5,0-35.3,15.8-35.3,35.3s15.8,35.3,35.3,35.3s35.3-15.8,35.3-35.3S69.5,14.7,50,14.7z M50,71.2 C38.3,71.2,28.8,61.7,28.8,50S38.3,28.8,50,28.8S71.2,38.3,71.2,50S61.7,71.2,50,71.2z"/>
                      <text x="50" y="60" fontFamily="'Poppins', sans-serif" fontSize="30" fill="currentColor" textAnchor="middle" fontWeight="bold">B</text>
                    </svg>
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
        </div>
      </div>
    </header>
  );
}
