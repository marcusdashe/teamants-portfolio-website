import { Factory, Building2, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const sectors = [
  {
    id: 'oil-gas',
    icon: Factory,
    title: 'Oil & Gas',
    description: 'Pioneering energy solutions with state-of-the-art technology and sustainable practices.',
  },
  {
    id: 'real-estate',
    icon: Building2,
    title: 'Real Estate',
    description: 'Developing iconic residential and commercial properties that define modern living.',
  },
  {
    id: 'procurement',
    icon: ShoppingCart,
    title: 'Procurement',
    description: 'Streamlining global supply chains with efficient and reliable procurement services.',
  },
];

export function SectorsSection() {
  return (
    <section id="sectors" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Our Expertise
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
          We operate at the intersection of industry, infrastructure, and commerce to deliver exceptional value.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {sectors.map((sector) => (
            <Card key={sector.id} id={sector.id} className="group flex transform flex-col overflow-hidden rounded-xl text-left shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <sector.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl font-bold">{sector.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <CardDescription className="flex-grow">{sector.description}</CardDescription>
                <div className="mt-6">
                  <Button asChild variant="link" className="p-0 text-primary">
                    <Link href="#">
                      Learn More
                      <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
