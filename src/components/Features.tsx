import { Zap, Shield, Code, Gauge, Lock, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Built for DonutSMP",
    description: "Specifically designed for the unique mechanics and gameplay of DonutSMP server environment.",
    color: "brand-primary",
  },
  {
    icon: Lock,
    title: "100% Free & Open Source",
    description: "No paywalls, no hidden fees. Completely free to download and use with full transparency.",
    color: "brand-secondary",
  },
  {
    icon: Code,
    title: "Extensive Module Library",
    description: "50+ modules covering PvP enhancements, automation tools, and utility features.",
    color: "brand-accent",
  },
  {
    icon: Gauge,
    title: "Performance Optimized",
    description: "Lightweight and efficient. Minimal impact on your game performance and FPS.",
    color: "brand-primary",
  },
  {
    icon: Shield,
    title: "Regular Updates",
    description: "Continuously improved with new features, bug fixes, and compatibility updates.",
    color: "brand-secondary",
  },
  {
    icon: Sparkles,
    title: "Easy to Use",
    description: "Simple installation process with intuitive interface. Get started in minutes.",
    color: "brand-accent",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-5xl md:text-6xl font-display font-black tracking-tight">
              Why Choose <span className="text-brand-primary">Krypton?</span>
            </h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              Experience the ultimate enhancement suite for DonutSMP with cutting-edge features
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="group relative p-8 bg-surface/50 backdrop-blur-sm border-border/50 hover:border-brand-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-brand-primary/20 hover:-translate-y-1"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className={`inline-flex p-3 rounded-lg bg-${feature.color}/10 mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 text-${feature.color}`} />
                  </div>
                  
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:text-brand-primary transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-foreground/60 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-xl bg-${feature.color}/10 -z-10`} />
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}