import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What are your shipping options?",
    answer: "We offer standard, express, and overnight shipping. Standard shipping takes 5-7 business days, express takes 2-3 business days, and overnight arrives the next business day. Shipping costs vary based on the option selected and your location."
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns on most items within 30 days of purchase. The item must be unused and in its original packaging. Some items, like final sale products, are not eligible for returns. Please visit our returns page for more details."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order has shipped, you will receive an email with a tracking number and a link to the carrier's website. You can use this information to track the status of your delivery."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship to over 100 countries worldwide. International shipping times and costs vary depending on the destination. Please note that customs fees and import duties may apply and are the responsibility of the customer."
  },
  {
    question: "How do I use a discount code?",
    answer: "You can apply your discount code at checkout. Simply enter the code in the 'Discount Code' or 'Promo Code' box and click 'Apply'. The discount will be reflected in your order total."
  },
    {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Barakha Shop Ltd gift cards. All transactions are secure and encrypted."
  }
];


export default function FaqPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 flex-grow">
        <section className="text-center mb-12">
            <h1 className="text-5xl font-bold font-headline text-primary mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Have questions? We're here to help. Check out our FAQ for answers to common inquiries.
            </p>
        </section>

        <section className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </section>
      </main>
      <Footer />
    </div>
  );
}
