import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/mock-data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 flex-grow">
        <section className="text-center mb-12">
            <h1 className="text-5xl font-bold font-headline text-primary mb-4">All Categories</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our wide range of product categories and find exactly what you're looking for.
            </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link href="/products" key={category}>
                <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <CardContent className="p-6 flex items-center justify-between">
                        <h3 className="text-xl font-semibold font-headline">{category}</h3>
                        <ArrowRight className="h-6 w-6 text-primary opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </CardContent>
                </Card>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
