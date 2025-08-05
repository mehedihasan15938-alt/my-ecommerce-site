
"use client";

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { products as initialProducts, categories, brands } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star, List, Grid } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type Product = typeof initialProducts[0];
const PRODUCTS_STORAGE_KEY = 'barakha-shop-products';


const ProductCard = ({ product, view }: { product: Product, view: 'grid' | 'list' }) => (
  <Card className={`w-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex ${view === 'grid' ? 'flex-col' : 'flex-row items-center'}`}>
    <CardHeader className="p-0">
      <Link href={`/products/${product.id}`} className="block">
        <Image
          src={product.images[0]}
          alt={product.name}
          width={400}
          height={400}
          className={`${view === 'grid' ? 'w-full h-60' : 'w-48 h-48'} object-cover`}
          data-ai-hint="product photo"
        />
      </Link>
    </CardHeader>
    <div className="flex flex-col flex-grow">
      <CardContent className="p-4 flex-grow">
        {product.category && <Badge variant="secondary" className="mb-2">{product.category}</Badge>}
        <CardTitle className="text-lg font-headline leading-tight mb-2">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        {view === 'list' && <p className="text-sm text-muted-foreground mb-2">{product.description.substring(0, 100)}...</p>}
        <div className="flex items-center">
          {Array(5).fill(0).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.rating})</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <div>
          {product.discountedPrice ? (
            <>
              <p className="text-xl font-bold text-primary">৳{product.discountedPrice.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground line-through">৳{product.price.toFixed(2)}</p>
            </>
          ) : (
            <p className="text-xl font-bold text-primary">৳{product.price.toFixed(2)}</p>
          )}
        </div>
        <Button asChild size="sm">
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </div>
  </Card>
);

const MAX_PRICE = 100000;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState({
    price: [0, MAX_PRICE],
    categories: [] as string[],
    brands: [] as string[],
    rating: 0,
  });
  const [sort, setSort] = useState('newest');
  const [view, setView] = useState<'grid' | 'list'>('grid');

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
  }, []);

  const handlePriceChange = (value: number[]) => {
    setFilters(prev => ({ ...prev, price: value }));
  };
  
  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category],
    }));
  };

  const handleBrandChange = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const handleRatingChange = (rating: number) => {
    setFilters(prev => ({ ...prev, rating }));
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter(product => {
      const price = product.discountedPrice || product.price;
      if (price < filters.price[0] || price > filters.price[1]) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) return false;
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) return false;
      if (product.rating < filters.rating) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => (a.discountedPrice || a.price) - (b.discountedPrice || b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.discountedPrice || b.price) - (a.discountedPrice || a.price));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        // Assuming higher ID is newer, for mock data
        result.sort((a, b) => {
            const a_timestamp = parseInt(a.id.split('_')[1] || '0');
            const b_timestamp = parseInt(b.id.split('_')[1] || '0');
            return b_timestamp - a_timestamp;
        });
        break;
    }

    return result;
  }, [products, filters, sort]);
  
  const clearFilters = () => {
    setFilters({
      price: [0, MAX_PRICE],
      categories: [],
      brands: [],
      rating: 0,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="container mx-auto px-4 my-8 flex-grow">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1 bg-card p-6 rounded-lg shadow-sm h-fit">
            <h3 className="text-xl font-bold mb-4 font-headline">Filters</h3>
            <Separator />
            
            <div className="py-4">
              <h4 className="font-semibold mb-2">Price Range</h4>
              <Slider
                value={filters.price}
                max={MAX_PRICE}
                step={100}
                onValueChange={handlePriceChange}
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>৳{filters.price[0]}</span>
                <span>৳{filters.price[1]}</span>
              </div>
            </div>
            
            <Separator />
            <div className="py-4">
              <h4 className="font-semibold mb-2">Categories</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {categories.map(cat => (
                  <div key={cat} className="flex items-center space-x-2">
                    <Checkbox id={cat} onCheckedChange={() => handleCategoryChange(cat)} checked={filters.categories.includes(cat)} />
                    <Label htmlFor={cat}>{cat}</Label>
                  </div>
                ))}
              </div>
            </div>
            
            <Separator />
            <div className="py-4">
              <h4 className="font-semibold mb-2">Brands</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {brands.map(brand => (
                  <div key={brand} className="flex items-center space-x-2">
                    <Checkbox id={brand} onCheckedChange={() => handleBrandChange(brand)} checked={filters.brands.includes(brand)} />
                    <Label htmlFor={brand}>{brand}</Label>
                  </div>
                ))}
              </div>
            </div>

            <Separator />
            <div className="py-4">
              <h4 className="font-semibold mb-2">Rating</h4>
               <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map(star => (
                    <button key={star} onClick={() => handleRatingChange(star)}>
                        <Star className={`w-6 h-6 transition-colors ${filters.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground hover:text-yellow-300'}`} />
                    </button>
                ))}
               </div>
            </div>

            <Button className="w-full mt-4" variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">{filteredAndSortedProducts.length} products found</p>
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <Button variant={view === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('grid')}>
                        <Grid className="w-5 h-5" />
                    </Button>
                    <Button variant={view === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('list')}>
                        <List className="w-5 h-5" />
                    </Button>
                 </div>
                <Select onValueChange={setSort} defaultValue="newest">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className={`gap-8 ${view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'flex flex-col'}`}>
              {filteredAndSortedProducts.length > 0 ? (
                filteredAndSortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} view={view} />
                ))
              ) : (
                <p className="text-muted-foreground col-span-full text-center">No products match your filters.</p>
              )}
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}

    