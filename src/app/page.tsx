import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { products } from '@/lib/mock-data';
import { Star } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);
  const bestSelling = products.slice(8, 12);

  const ProductCard = ({ product }: { product: typeof products[0] }) => (
    <Card className="w-full max-w-sm overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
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
      <CardContent className="p-4 flex-grow">
        {product.category && <Badge variant="secondary" className="mb-2">{product.category}</Badge>}
        <CardTitle className="text-lg font-headline leading-tight">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <div className="flex items-center mt-2">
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
              <p className="text-xl font-bold text-primary">${product.discountedPrice.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground line-through">${product.price.toFixed(2)}</p>
            </>
          ) : (
            <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
          )}
        </div>
        <Button asChild size="sm">
          <Link href={`/products/${product.id}`}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-primary/10 py-10 md:py-20">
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
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="text-center md:text-left">
                      <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary mb-4">
                        Mega Sale is Live!
                      </h1>
                      <p className="text-lg text-foreground mb-6">
                        Get up to 50% off on selected items. Don't miss out on the biggest sale of the season.
                      </p>
                      <Button size="lg" asChild>
                        <Link href="/products">Shop Now</Link>
                      </Button>
                    </div>
                    <div>
                      <Image src="https://placehold.co/600x400.png" alt="Sale Banner" width={600} height={400} className="rounded-lg shadow-xl" data-ai-hint="fashion sale" />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                   <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="text-center md:text-left">
                      <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary mb-4">
                        Fresh Arrivals
                      </h1>
                      <p className="text-lg text-foreground mb-6">
                        Check out our latest collection of products.
                      </p>
                      <Button size="lg" asChild>
                        <Link href="/products">Explore</Link>
                      </Button>
                    </div>
                    <div>
                      <Image src="https://placehold.co/600x400.png" alt="New Arrivals" width={600} height={400} className="rounded-lg shadow-xl" data-ai-hint="new products" />
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {["Electronics", "Apparel", "Home Goods", "Books", "Beauty", "Groceries"].map(category => (
                <Link href="/products" key={category}>
                  <div className="bg-card p-6 rounded-lg shadow-md text-center hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
                    <p className="font-semibold">{category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">New Arrivals</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Best Selling */}
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">Best Selling</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
              {bestSelling.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
