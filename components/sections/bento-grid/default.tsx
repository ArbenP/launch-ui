import {
  CalendarIcon,
  FileTextIcon,
  GlobeIcon,
  RocketIcon,
  ShieldIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react";
import { ReactNode } from "react";

import { BentoGrid, BentoGridItem } from "../../ui/bento-grid";
import { Section } from "../../ui/section";

interface BentoItemProps {
  title: string;
  description: string;
  header?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

interface BentoGridSectionProps {
  title?: string;
  description?: string;
  items?: BentoItemProps[] | false;
  className?: string;
}

export default function BentoGridSection({
  title = "Build with powerful features",
  description = "Launch UI components are designed to help you build modern websites faster. Each component is crafted with attention to detail and best practices.",
  items = [
    {
      title: "Lightning Fast",
      description:
        "Built on Next.js 15 and React 19 for blazing fast performance and optimal user experience.",
      header: (
        <div className="bg-linear-to-br from-blue-500/20 to-purple-500/20 flex h-full w-full items-center justify-center">
          <ZapIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <ZapIcon className="size-5" />,
      className: "md:col-span-2",
    },
    {
      title: "Fully Responsive",
      description:
        "Every component adapts beautifully to any screen size, from mobile to desktop.",
      header: (
        <div className="bg-linear-to-br from-green-500/20 to-teal-500/20 flex h-full w-full items-center justify-center">
          <GlobeIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <GlobeIcon className="size-5" />,
    },
    {
      title: "Secure by Default",
      description:
        "Built with security best practices to protect your users and data.",
      header: (
        <div className="bg-linear-to-br from-orange-500/20 to-red-500/20 flex h-full w-full items-center justify-center">
          <ShieldIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <ShieldIcon className="size-5" />,
    },
    {
      title: "Rich Documentation",
      description:
        "Comprehensive guides and examples to help you get started quickly.",
      header: (
        <div className="bg-linear-to-br from-purple-500/20 to-pink-500/20 flex h-full w-full items-center justify-center">
          <FileTextIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <FileTextIcon className="size-5" />,
      className: "md:col-span-1",
    },
    {
      title: "Ready to Launch",
      description:
        "Production-ready components tested and optimized for real-world use.",
      header: (
        <div className="bg-linear-to-br from-cyan-500/20 to-blue-500/20 flex h-full w-full items-center justify-center">
          <RocketIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <RocketIcon className="size-5" />,
      className: "md:col-span-1",
    },
    {
      title: "Always Updated",
      description:
        "Regular updates with new features, improvements, and bug fixes.",
      header: (
        <div className="bg-linear-to-br from-yellow-500/20 to-orange-500/20 flex h-full w-full items-center justify-center">
          <CalendarIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <CalendarIcon className="size-5" />,
    },
    {
      title: "Built with Care",
      description:
        "Each component is crafted with attention to detail and user experience.",
      header: (
        <div className="bg-linear-to-br from-pink-500/20 to-rose-500/20 flex h-full w-full items-center justify-center">
          <SparklesIcon className="text-primary size-16 opacity-40" />
        </div>
      ),
      icon: <SparklesIcon className="size-5" />,
      className: "md:col-span-2",
    },
  ],
  className,
}: BentoGridSectionProps) {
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
        {items !== false && items.length > 0 && (
          <BentoGrid>
            {items.map((item, index) => (
              <BentoGridItem
                key={index}
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
                className={item.className}
              />
            ))}
          </BentoGrid>
        )}
      </div>
    </Section>
  );
}
