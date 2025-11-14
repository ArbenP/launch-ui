import { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Section } from "../../ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";

interface TabItem {
  value: string;
  label: string;
  title?: string;
  description?: string;
  content: ReactNode;
}

interface TabsSectionProps {
  title?: string;
  description?: string;
  tabs?: TabItem[] | false;
  defaultValue?: string;
  orientation?: "horizontal" | "vertical";
  alignment?: "start" | "center" | "end";
  className?: string;
}

export default function TabsSection({
  title = "Explore our features",
  description = "Discover everything our platform has to offer. Switch between tabs to learn more about each feature.",
  tabs = [
    {
      value: "overview",
      label: "Overview",
      title: "Complete Overview",
      description: "Everything you need to know about our platform",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Our platform provides a comprehensive suite of tools designed to help you build, deploy,
            and scale your applications with ease. From development to production, we&apos;ve got you
            covered every step of the way.
          </p>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5">
            <li>Intuitive dashboard for managing all your projects</li>
            <li>Real-time analytics and monitoring</li>
            <li>Built-in CI/CD pipelines</li>
            <li>Automatic scaling and load balancing</li>
          </ul>
        </div>
      ),
    },
    {
      value: "performance",
      label: "Performance",
      title: "Lightning Fast Performance",
      description: "Optimized for speed and efficiency",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Experience unmatched performance with our globally distributed infrastructure. Your
            applications will load in milliseconds, no matter where your users are located.
          </p>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5">
            <li>Edge network with 200+ locations worldwide</li>
            <li>Automatic image and asset optimization</li>
            <li>Smart caching strategies</li>
            <li>99.99% uptime SLA</li>
          </ul>
        </div>
      ),
    },
    {
      value: "security",
      label: "Security",
      title: "Enterprise-Grade Security",
      description: "Protect your data and users",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Security is at the core of everything we do. Our platform is built with multiple layers
            of protection to keep your data and applications secure.
          </p>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5">
            <li>SOC 2 Type II certified</li>
            <li>Automatic SSL/TLS certificates</li>
            <li>DDoS protection and WAF</li>
            <li>Regular security audits and penetration testing</li>
          </ul>
        </div>
      ),
    },
    {
      value: "support",
      label: "Support",
      title: "24/7 Expert Support",
      description: "We're here to help, anytime",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Our dedicated support team is available around the clock to help you succeed. Whether
            you need technical assistance or strategic guidance, we&apos;re here for you.
          </p>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5">
            <li>24/7 live chat support</li>
            <li>Priority email support</li>
            <li>Dedicated account manager (Enterprise)</li>
            <li>Comprehensive documentation and guides</li>
          </ul>
        </div>
      ),
    },
  ],
  defaultValue,
  orientation = "horizontal",
  alignment = "start",
  className,
}: TabsSectionProps) {
  const defaultTab = defaultValue || (tabs !== false && tabs.length > 0 ? tabs[0].value : "");

  const alignmentClasses = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
  };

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

        {tabs !== false && tabs.length > 0 && (
          <Tabs defaultValue={defaultTab} className="w-full">
            <div
              className={`flex ${
                orientation === "vertical"
                  ? "flex-col gap-6 lg:flex-row"
                  : "flex-col gap-6"
              }`}
            >
              <TabsList
                className={`${orientation === "vertical" ? "flex-col lg:h-auto" : "w-full"} ${alignmentClasses[alignment]}`}
              >
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className={orientation === "vertical" ? "w-full justify-start" : ""}
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="flex-1">
                {tabs.map((tab) => (
                  <TabsContent key={tab.value} value={tab.value} className="mt-0">
                    <Card>
                      <CardHeader>
                        {tab.title && <CardTitle>{tab.title}</CardTitle>}
                        {tab.description && (
                          <CardDescription>{tab.description}</CardDescription>
                        )}
                      </CardHeader>
                      <CardContent>{tab.content}</CardContent>
                    </Card>
                  </TabsContent>
                ))}
              </div>
            </div>
          </Tabs>
        )}
      </div>
    </Section>
  );
}
