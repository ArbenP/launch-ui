"use client";

import { ReactNode } from "react";

import { Card, CardContent } from "../../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../ui/carousel";
import { Section } from "../../ui/section";

interface CarouselSlide {
  title?: string;
  description?: string;
  content: ReactNode;
}

interface CarouselSectionProps {
  title?: string;
  description?: string;
  slides?: CarouselSlide[] | false;
  loop?: boolean;
  slidesPerView?: 1 | 2 | 3;
  className?: string;
}

export default function CarouselSection({
  title = "Discover our solutions",
  description = "Explore our comprehensive suite of products and services designed to help you succeed.",
  slides = [
    {
      title: "Slide 1",
      description: "First slide description",
      content: (
        <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-8">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-semibold">Powerful Analytics</h3>
            <p className="text-muted-foreground">
              Track and analyze your data with real-time insights
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Slide 2",
      description: "Second slide description",
      content: (
        <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/20 to-teal-500/20 p-8">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-semibold">Seamless Integration</h3>
            <p className="text-muted-foreground">
              Connect with your favorite tools and services
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Slide 3",
      description: "Third slide description",
      content: (
        <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/20 p-8">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-semibold">Enterprise Security</h3>
            <p className="text-muted-foreground">
              Bank-level security to protect your valuable data
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Slide 4",
      description: "Fourth slide description",
      content: (
        <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-8">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-semibold">24/7 Support</h3>
            <p className="text-muted-foreground">
              Expert help whenever you need it, day or night
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Slide 5",
      description: "Fifth slide description",
      content: (
        <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-8">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-semibold">Global Scale</h3>
            <p className="text-muted-foreground">
              Reach users worldwide with our distributed infrastructure
            </p>
          </div>
        </div>
      ),
    },
  ],
  loop = true,
  slidesPerView = 1,
  className,
}: CarouselSectionProps) {
  const basisClass = {
    1: "md:basis-full",
    2: "md:basis-1/2",
    3: "md:basis-1/3",
  }[slidesPerView];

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

        {slides !== false && slides.length > 0 && (
          <Carousel
            opts={{
              align: "start",
              loop: loop,
            }}
            className="w-full"
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index} className={basisClass}>
                  <Card>
                    <CardContent className="p-6">{slide.content}</CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        )}
      </div>
    </Section>
  );
}
