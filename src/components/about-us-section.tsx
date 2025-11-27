import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutUsSection() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us-image');

  return (
    <section className="w-full bg-primary py-16 text-primary-foreground md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Forging the Future, Together
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80">
              Teamants Resources Ltd was founded on the principle of integrated excellence. We believe that by mastering diverse yet interconnected sectors, we can create synergies that drive innovation, efficiency, and sustainable growth for our clients and partners worldwide.
            </p>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Our commitment to quality, integrity, and forward-thinking solutions is the bedrock of our operations, from the energy fields to the urban skyline and across global markets.
            </p>
          </div>
          <div className="order-1 md:order-2">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                width={800}
                height={600}
                className="aspect-[4/3] w-full overflow-hidden rounded-xl object-cover shadow-2xl"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
