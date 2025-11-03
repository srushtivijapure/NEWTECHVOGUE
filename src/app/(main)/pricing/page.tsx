import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    priceSuffix: "/ month",
    description: "Get started and connect with the community.",
    features: [
      "Create 1 profile",
      "Appear at the bottom of search results",
      "5 applications per month (for Freelancers)",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$25",
    priceSuffix: "/ month",
    description: "For professionals who want to stand out.",
    features: [
        "Create multiple profiles",
        "Priority placement in search results",
        "Unlimited applications per month (for Freelancers)",
    ],
    cta: "Upgrade to Pro",
  },
  {
    name: "Premium",
    price: "$75",
    priceSuffix: "/ month",
    description: "For leaders who want maximum visibility and impact.",
    features: [
        "Create unlimited profiles",
        "Access to profile templates",
        "Top placement in search results",
        "Featured on the homepage",
    ],
    cta: "Go Premium",
  },
];

export default function PricingPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight">Pricing Plans</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Choose the plan that's right for you and unlock the full potential of NexusBloom.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <Card key={tier.name} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
              <div>
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-muted-foreground">{tier.priceSuffix}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={tier.name === 'Pro' ? 'default' : 'outline'}>{tier.cta}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
