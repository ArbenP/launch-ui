import { CheckIcon } from "lucide-react";
import { ReactNode } from "react";

import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Mockup } from "../../ui/mockup";
import Screenshot from "../../ui/screenshot";
import { Section } from "../../ui/section";

interface FeatureItem {
  text: string;
  icon?: ReactNode;
}

interface FeatureProps {
  badge?: string | false;
  title?: string;
  description?: string;
  features?: FeatureItem[] | false;
  image?: ReactNode | false;
  imagePosition?: "left" | "right";
  cta?: {
    text: string;
    href: string;
  } | false;
  className?: string;
}

export default function Feature({
  badge = "Features",
  title = "Everything you need to succeed",
  description = "Our platform provides all the tools and features you need to build, launch, and grow your product. From development to deployment, we've got you covered.",
  features = [
    { text: "Lightning-fast performance optimized for speed" },
    { text: "Built-in security features to protect your data" },
    { text: "Seamless integrations with popular tools" },
    { text: "24/7 customer support when you need help" },
    { text: "Automatic backups and disaster recovery" },
    { text: "Advanced analytics and reporting" },
  ],
  image = (
    <Screenshot
      srcLight="/dashboard-light.png"
      srcDark="/dashboard-dark.png"
      alt="Feature showcase"
      width={1248}
      height={765}
      className="w-full"
    />
  ),
  imagePosition = "right",
  cta = {
    text: "Learn more",
    href: "#",
  },
  className,
}: FeatureProps) {
  const contentSection = (
    <div className="flex flex-col gap-6">
      {badge !== false && <Badge variant="outline">{badge}</Badge>}
      <div className="flex flex-col gap-4">
        <h2 className="text-3xl leading-tight font-semibold sm:text-4xl sm:leading-tight">
          {title}
        </h2>
        <p className="text-muted-foreground text-lg">{description}</p>
      </div>
      {features !== false && features.length > 0 && (
        <ul className="flex flex-col gap-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="bg-primary/10 text-primary mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
                {feature.icon || <CheckIcon className="size-3" />}
              </div>
              <span className="text-foreground">{feature.text}</span>
            </li>
          ))}
        </ul>
      )}
      {cta !== false && (
        <div className="flex gap-4">
          <Button asChild>
            <a href={cta.href}>{cta.text}</a>
          </Button>
        </div>
      )}
    </div>
  );

  const imageSection = image !== false && (
    <div className="flex items-center justify-center">
      <Mockup type="responsive" className="w-full">
        {image}
      </Mockup>
    </div>
  );

  return (
    <Section className={className}>
      <div className="max-w-container mx-auto">
        <div
          className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
            imagePosition === "left" ? "lg:flex-row-reverse" : ""
          }`}
        >
          {imagePosition === "left" && imageSection}
          {contentSection}
          {imagePosition === "right" && imageSection}
        </div>
      </div>
    </Section>
  );
}
