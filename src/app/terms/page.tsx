"use client";

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState, useEffect } from 'react';

export default function TermsPage() {
  const [renderedDate, setRenderedDate] = useState('');

  useEffect(() => {
    // This now only runs on the client, preventing the hydration mismatch.
    setRenderedDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 flex-grow">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-4xl font-bold font-headline text-primary text-center">Terms of Service</CardTitle>
            <p className="text-center text-muted-foreground">Last updated: {renderedDate || '...'}</p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none text-muted-foreground">
            <p>
              Welcome to Barakha Shop Ltd. These terms and conditions outline the rules and regulations for the use of Barakha Shop Ltd's Website, located at barakhashop.com.
            </p>

            <h3 className="font-headline text-foreground">1. General</h3>
            <p>
              By accessing this website we assume you accept these terms and conditions. Do not continue to use Barakha Shop Ltd if you do not agree to take all of the terms and conditions stated on this page.
            </p>

            <h3 className="font-headline text-foreground">2. License</h3>
            <p>
              Unless otherwise stated, Barakha Shop Ltd and/or its licensors own the intellectual property rights for all material on Barakha Shop Ltd. All intellectual property rights are reserved. You may access this from Barakha Shop Ltd for your own personal use subjected to restrictions set in these terms and conditions.
            </p>
            <p>
              You must not:
            </p>
            <ul>
              <li>Republish material from Barakha Shop Ltd</li>
              <li>Sell, rent or sub-license material from Barakha Shop Ltd</li>
              <li>Reproduce, duplicate or copy material from Barakha Shop Ltd</li>
              <li>Redistribute content from Barakha Shop Ltd</li>
            </ul>

            <h3 className="font-headline text-foreground">3. User Comments</h3>
            <p>
              This Agreement shall begin on the date hereof. Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. Barakha Shop Ltd does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of Barakha Shop Ltd,its agents and/or affiliates.
            </p>

            <h3 className="font-headline text-foreground">4. Governing Law</h3>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which the company is established, without regard to its conflict of law provisions.
            </p>
            
            <h3 className="font-headline text-foreground">5. Changes to Terms</h3>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>

          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
