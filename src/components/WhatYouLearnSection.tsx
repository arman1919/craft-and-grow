import { Target, TrendingUp, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Target,
    title: "Client Acquisition",
    description: "Learn exactly how I would prospect clients if I was starting today in the market"
  },
  {
    icon: TrendingUp,
    title: "Proven Methods",
    description: "The work methods I believe have been the differentiators to achieve great results"
  },
  {
    icon: Zap,
    title: "Build Your Brand",
    description: "A step-by-step to become a reference and be sought after by clients"
  },
  {
    icon: Users,
    title: "Freedom Lifestyle",
    description: "How to develop in your life the 3 freedoms that a designer career offers"
  }
];

const WhatYouLearnSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-card">
      <div className="container">
        <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-center mb-12">
          What You'll <span className="text-gradient">Learn</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl bg-secondary/50 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:glow-primary transition-all duration-300">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="cta" size="lg">
            I Want to Join
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhatYouLearnSection;
