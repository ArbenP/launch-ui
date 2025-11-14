import { QuoteIcon, StarIcon } from "lucide-react";

import { Card, CardContent } from "../../ui/card";
import { Marquee } from "../../ui/marquee";
import { Section } from "../../ui/section";

interface Review {
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating?: number;
}

interface SocialProofProps {
  title?: string;
  description?: string;
  reviews?: Review[] | false;
  variant?: "grid" | "marquee" | "masonry";
  className?: string;
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="hover:shadow-lg w-full max-w-md transition-shadow">
      <CardContent className="flex flex-col gap-4 p-6">
        {review.rating && (
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon
                key={i}
                className={`size-4 ${
                  i < review.rating!
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
        )}
        <div className="relative">
          <QuoteIcon className="text-muted-foreground absolute -top-2 left-0 size-5 opacity-30" />
          <p className="text-foreground pl-6 text-sm leading-relaxed">
            {review.content}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {review.avatar ? (
            <img
              src={review.avatar}
              alt={review.name}
              className="size-10 rounded-full"
            />
          ) : (
            <div className="bg-primary/10 flex size-10 items-center justify-center rounded-full">
              <span className="text-primary text-sm font-semibold">
                {review.name.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <p className="font-semibold text-sm leading-tight">
              {review.name}
            </p>
            <p className="text-muted-foreground text-xs">{review.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SocialProof({
  title = "Loved by thousands of developers",
  description = "See what developers and designers are saying about Launch UI components.",
  reviews = [
    {
      name: "Sarah Johnson",
      role: "Senior Frontend Developer",
      content:
        "Launch UI has completely transformed how I build landing pages. The components are beautifully designed and incredibly easy to customize. I've cut my development time in half!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Product Designer",
      content:
        "As a designer who codes, I appreciate the attention to detail in these components. They're not just functional - they're elegant. The dark mode support is flawless.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Indie Hacker",
      content:
        "I launched my SaaS product in record time thanks to Launch UI. The quality of the components rivals expensive UI kits, and it's built on technologies I already know.",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Tech Lead",
      content:
        "We standardized on Launch UI for all our product landing pages. The consistency across components and excellent documentation make onboarding new team members a breeze.",
      rating: 5,
    },
    {
      name: "Alex Thompson",
      role: "Full Stack Developer",
      content:
        "The TypeScript support and accessibility features are top-notch. These components are production-ready out of the box, which is rare to find in the open source world.",
      rating: 5,
    },
    {
      name: "Jessica Park",
      role: "Startup Founder",
      content:
        "Launch UI helped us create a professional, polished website without hiring a designer. The components are modern, responsive, and look great on all devices.",
      rating: 5,
    },
  ],
  variant = "marquee",
  className,
}: SocialProofProps) {
  const firstRow = reviews !== false ? reviews.slice(0, Math.ceil(reviews.length / 2)) : [];
  const secondRow = reviews !== false ? reviews.slice(Math.ceil(reviews.length / 2)) : [];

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

        {variant === "marquee" && reviews !== false && (
          <div className="relative flex flex-col gap-4 overflow-hidden">
            <Marquee pauseOnHover className="[--duration:30s]">
              {firstRow.map((review, index) => (
                <ReviewCard key={index} review={review} />
              ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:30s]">
              {secondRow.map((review, index) => (
                <ReviewCard key={index} review={review} />
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/12 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/12 bg-gradient-to-l from-background"></div>
          </div>
        )}

        {variant === "grid" && reviews !== false && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <ReviewCard key={index} review={review} />
            ))}
          </div>
        )}

        {variant === "masonry" && reviews !== false && (
          <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
            {reviews.map((review, index) => (
              <div key={index} className="mb-4 break-inside-avoid">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
