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
        <Link href="/" className="flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="h-10 w-10 text-primary">
            <path fill="currentColor" d="M50,5.3c-24.7,0-44.7,20-44.7,44.7s20,44.7,44.7,44.7s44.7-20,44.7-44.7S74.7,5.3,50,5.3z M71.2,50 c0,11.7-9.5,21.2-21.2,21.2S28.8,61.7,28.8,50S38.3,28.8,50,28.8S71.2,38.3,71.2,50z"/>
            <path fill="var(--background)" d="M50,14.7c-19.5,0-35.3,15.8-35.3,35.3s15.8,35.3,35.3,35.3s35.3-15.8,35.3-35.3S69.5,14.7,50,14.7z M50,71.2 C38.3,71.2,28.8,61.7,28.8,50S38.3,28.8,50,28.8S71.2,38.3,71.2,50S61.7,71.2,50,71.2z"/>
            <text x="50" y="60" fontFamily="'Poppins', sans-serif" fontSize="30" fill="currentColor" textAnchor="middle" fontWeight="bold">B</text>
          </svg>
          <span className="font-bold text-2xl font-headline text-primary">Barakha Shop Ltd</span>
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
           <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" className="flex-col h-auto p-1" asChild>
                    <Link href="/profile">
                    <User className="h-6 w-6" />
                    <span className="text-xs">Account</span>
                    </Link>
                </Button>
                <Button variant="ghost" className="flex-col h-auto p-1">
                    <Heart className="h-6 w-6" />
                    <span className="text-xs">Wishlist</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto p-1" asChild>
                    <Link href="/checkout">
                    <ShoppingCart className="h-6 w-6" />
                    <span className="text-xs">Cart</span>
                    </Link>
                </Button>
           </div>
          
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
