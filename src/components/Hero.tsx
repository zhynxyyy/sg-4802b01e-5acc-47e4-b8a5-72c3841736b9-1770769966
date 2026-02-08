import { Download, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute inset-0 gradient-bg" />
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] animate-pulse animation-delay-400" />

      <div className="container relative z-10 px-6 py-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-primary/30 bg-brand-primary/10 backdrop-blur-sm animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-sm font-semibold text-brand-primary">
              Version 15 • Minecraft 1.21.1
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter animate-fade-in-up animation-delay-200">
            <span className="block text-foreground">KRYPTON</span>
            <span className="block glow-text text-brand-primary">CLIENT</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-foreground/70 font-semibold max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
            The most advanced DonutSMP addon. PvP, Automation, Utility.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-600">
            <Button 
              asChild
              size="lg"
              className="text-lg px-8 py-6 bg-brand-primary hover:bg-brand-primary/90 text-background font-bold shadow-2xl shadow-brand-primary/40 hover:shadow-brand-primary/60 transition-all hover:scale-105"
            >
              <Link href="#download" className="flex items-center gap-3">
                <Download className="w-5 h-5" />
                Download Now
              </Link>
            </Button>
            
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-brand-primary/30 hover:border-brand-primary hover:bg-brand-primary/10 font-bold transition-all"
            >
              <Link href="#features" className="flex items-center gap-3">
                Explore Features
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 animate-fade-in-up animation-delay-800">
            <div className="text-center">
              <div className="text-4xl font-display font-black text-brand-primary">50+</div>
              <div className="text-sm text-foreground/60 font-semibold mt-1">Modules</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-black text-brand-secondary">100%</div>
              <div className="text-sm text-foreground/60 font-semibold mt-1">Free</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-black text-brand-accent">v15</div>
              <div className="text-sm text-foreground/60 font-semibold mt-1">Latest</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}