
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { products } from '@/lib/mock-data';
import { Star } from 'lucide-react';

const ProductCard = ({ product }: { product: typeof products[0] }) => (
    <Card className="w-full max-w-sm overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col border-0 rounded-none h-full">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="w-full h-60 object-cover"
            data-ai-hint="product image"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow bg-white">
        <CardTitle className="text-sm font-normal leading-tight h-10 overflow-hidden">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
         <div className="flex items-center mt-2">
          {product.discountedPrice ? (
            <>
              <p className="text-lg font-bold text-primary">৳{product.discountedPrice.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground line-through ml-2">৳{product.price.toFixed(2)}</p>
            </>
          ) : (
            <p className="text-lg font-bold text-primary">৳{product.price.toFixed(2)}</p>
          )}
        </div>
        <div className="flex items-center mt-1">
          {Array(5).fill(0).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}/>
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.rating})</span>
        </div>
      </CardContent>
    </Card>
  );

export default function Home() {
  const featuredProducts = products.slice(0, 10);
  const newArrivals = products.slice(10, 20);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-background">
        {/* Hero Section */}
        <section className="py-2">
          <div className="container mx-auto px-4">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                <CarouselItem>
                  <Image src="https://placehold.co/1200x400.png" alt="Sale Banner" width={1200} height={400} className="rounded-lg w-full" data-ai-hint="electronics sale" />
                </CarouselItem>
                <CarouselItem>
                   <Image src="https://placehold.co/1200x400.png" alt="New Arrivals" width={1200} height={400} className="rounded-lg w-full" data-ai-hint="fashion promo" />
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="bg-white p-6 shadow-md rounded-lg">
                <h2 className="text-2xl font-bold mb-4 font-headline text-primary">Featured Products</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
                </div>
            </div>
          </div>
        </section>

        {/* Banner Section */}
        <section className="py-8">
            <div className="container mx-auto px-4">
                <div className="relative rounded-lg overflow-hidden">
                    <Image src="https://placehold.co/1200x300.png" alt="Promotional Banner" width={1200} height={300} className="w-full" data-ai-hint="special offer" />
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center">
                        <h2 className="text-4xl font-bold text-white mb-4 font-headline">Special Offer!</h2>
                        <p className="text-lg text-white/90 mb-6 max-w-2xl">
                            Get up to 50% off on selected items. Don't miss out on our amazing deals.
                        </p>
                        <Button size="lg" asChild>
                            <Link href="/products">Shop Now</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>

        {/* New Arrivals */}
        <section className="py-8">
          <div className="container mx-auto px-4">
              <div className="bg-white p-6 shadow-md rounded-lg">
                <h2 className="text-2xl font-bold mb-4 font-headline text-primary">New Arrivals</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {newArrivals.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
                </div>
            </div>
          </div>
        </section>
        

      </main>
      <Footer />
    </div>
  );
}
