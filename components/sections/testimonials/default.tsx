"use client";

import { QuoteIcon, StarIcon } from "lucide-react";

import { Card, CardContent } from "../../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../ui/carousel";
import { Section } from "../../ui/section";

interface Testimonial {
  name: string;
  role: string;
  company?: string;
  content: string;
  avatar?: string;
  rating?: number;
}

interface TestimonialsProps {
  title?: string;
  description?: string;
  testimonials?: Testimonial[] | false;
  variant?: "grid" | "carousel" | "featured";
  columns?: 1 | 2 | 3;
  className?: string;
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
        <div className="space-y-4">
          {testimonial.rating && (
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon
                  key={i}
                  className={`size-4 ${
                    i < testimonial.rating!
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
          )}
          <div className="relative">
            <QuoteIcon className="text-muted-foreground absolute -top-2 left-0 size-6 opacity-20" />
            <p className="text-foreground pl-8 leading-relaxed">
              {testimonial.content}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 border-t pt-4">
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="size-12 rounded-full object-cover"
            />
          ) : (
            <div className="bg-primary/10 flex size-12 shrink-0 items-center justify-center rounded-full">
              <span className="text-primary text-lg font-semibold">
                {testimonial.name.charAt(0)}
              </span>
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold leading-tight">
              {testimonial.name}
            </p>
            <p className="text-muted-foreground truncate text-sm">
              {testimonial.role}
              {testimonial.company && ` at ${testimonial.company}`}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Testimonials({
  title = "What our customers say",
  description = "Don't just take our word for it - hear from some of our satisfied customers about their experience with our platform.",
  testimonials = [
    {
      name: "Alex Johnson",
      role: "CTO",
      company: "TechCorp",
      content:
        "This platform has revolutionized how we build and deploy applications. The developer experience is outstanding, and the performance improvements have been remarkable. We've reduced our deployment time by 70%.",
      rating: 5,
    },
    {
      name: "Sarah Williams",
      role: "Lead Developer",
      company: "StartupXYZ",
      content:
        "As a small team, we needed tools that would help us move fast without sacrificing quality. This solution delivered beyond our expectations. The built-in features saved us months of development time.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Engineering Manager",
      company: "Enterprise Inc",
      content:
        "We migrated our entire infrastructure to this platform, and it was the best decision we made. The scalability, security, and support have been phenomenal. Our team is more productive than ever.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager",
      company: "InnovateNow",
      content:
        "The ease of use and powerful features make this an indispensable tool for our product development. We can iterate faster and deliver better experiences to our users. Highly recommended!",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Software Architect",
      company: "CloudSolutions",
      content:
        "I've worked with many platforms over the years, and this one stands out for its thoughtful design and robust capabilities. The documentation is excellent, and the community is very supportive.",
      rating: 5,
    },
    {
      name: "Jessica Martinez",
      role: "Full Stack Developer",
      company: "DevStudio",
      content:
        "Building modern web applications has never been easier. The components are well-designed, performant, and accessible. It's clear that a lot of care went into creating this platform.",
      rating: 5,
    },
  ],
  variant = "grid",
  columns = 3,
  className,
}: TestimonialsProps) {
  const gridColsClass = {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
  }[columns];

  const carouselBasisClass = {
    1: "md:basis-full",
    2: "md:basis-1/2",
    3: "md:basis-1/3",
  }[columns];

  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-[740px] text-lg">
            {description}
          </p>
        </div>

        {variant === "grid" && testimonials !== false && (
          <div className={`grid grid-cols-1 gap-6 ${gridColsClass}`}>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        )}

        {variant === "carousel" && testimonials !== false && (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className={carouselBasisClass}>
                  <TestimonialCard testimonial={testimonial} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        )}

        {variant === "featured" && testimonials !== false && testimonials.length > 0 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Featured testimonial - spans 2 columns */}
            <div className="lg:col-span-2">
              <Card className="h-full">
                <CardContent className="flex h-full flex-col justify-between gap-6 p-8">
                  <div className="space-y-6">
                    {testimonials[0].rating && (
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`size-5 ${
                              i < testimonials[0].rating!
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                    <div className="relative">
                      <QuoteIcon className="text-muted-foreground absolute -top-2 left-0 size-8 opacity-20" />
                      <p className="text-foreground pl-12 text-xl leading-relaxed">
                        {testimonials[0].content}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 border-t pt-6">
                    {testimonials[0].avatar ? (
                      <img
                        src={testimonials[0].avatar}
                        alt={testimonials[0].name}
                        className="size-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="bg-primary/10 flex size-16 shrink-0 items-center justify-center rounded-full">
                        <span className="text-primary text-2xl font-semibold">
                          {testimonials[0].name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-lg font-semibold leading-tight">
                        {testimonials[0].name}
                      </p>
                      <p className="text-muted-foreground truncate">
                        {testimonials[0].role}
                        {testimonials[0].company && ` at ${testimonials[0].company}`}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side testimonials */}
            <div className="flex flex-col gap-6">
              {testimonials.slice(1, 3).map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
