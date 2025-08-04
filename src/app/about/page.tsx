import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h1 className="text-5xl font-bold font-headline text-primary mb-4">About Barakha Shop Ltd</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Your trusted partner for quality products. We are dedicated to bringing you the best items with an unparalleled shopping experience.
          </p>
        </section>

        <section className="mb-12">
          <Image 
            src="https://placehold.co/1200x500.png" 
            alt="Our Team"
            width={1200}
            height={500}
            className="rounded-lg shadow-xl"
            data-ai-hint="team photo"
          />
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-12 text-center">
          <Card>
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Our Story</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Founded in 2024, Barakha Shop Ltd started with a simple idea: to make high-quality products accessible to everyone. From a small garage to a thriving online store, our journey has been driven by passion and a commitment to our customers.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
               <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <Target className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our mission is to provide an exceptional selection of products, unbeatable value, and outstanding customer service. We aim to build a community of happy customers who trust us for all their shopping needs.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
               <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <Eye className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We envision a world where shopping is not just a transaction, but an experience. We strive to be the most customer-centric company, where people can find and discover anything they might want to buy online.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}
