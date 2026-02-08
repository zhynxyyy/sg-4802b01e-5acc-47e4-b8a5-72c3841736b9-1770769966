import Link from "next/link";
import { Zap, Github, MessageSquare, Shield } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/50 bg-surface/30 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Zap className="w-8 h-8 text-brand-primary" />
                <div className="absolute inset-0 blur-xl bg-brand-primary/30" />
              </div>
              <span className="text-2xl font-display font-black tracking-tight">
                KRYPTON
              </span>
            </div>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Advanced DonutSMP client addon with 50+ modules for PvP, automation, and utility enhancements.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-primary">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              <Link 
                href="#features" 
                className="text-sm text-foreground/60 hover:text-brand-primary transition-colors"
              >
                Features
              </Link>
              <Link 
                href="#download" 
                className="text-sm text-foreground/60 hover:text-brand-primary transition-colors"
              >
                Download
              </Link>
              <Link 
                href="#modules" 
                className="text-sm text-foreground/60 hover:text-brand-primary transition-colors"
              >
                Modules
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-primary">
              Resources
            </h4>
            <nav className="flex flex-col gap-2">
              <a 
                href="#" 
                className="text-sm text-foreground/60 hover:text-brand-primary transition-colors flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a 
                href="#" 
                className="text-sm text-foreground/60 hover:text-brand-primary transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Discord
              </a>
              <a 
                href="#" 
                className="text-sm text-foreground/60 hover:text-brand-primary transition-colors flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                Documentation
              </a>
            </nav>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-primary">
              Legal
            </h4>
            <div className="space-y-2 text-xs text-foreground/50 leading-relaxed">
              <p>
                This is a third-party client modification. Use at your own discretion.
              </p>
              <p>
                Not affiliated with Mojang Studios or Microsoft.
              </p>
              <p className="pt-2 text-brand-primary/60">
                Open Source • MIT License
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-foreground/50">
              © {currentYear} Krypton Client. All rights reserved.
            </p>
            <p className="text-xs text-foreground/40">
              Built for DonutSMP • Minecraft 1.21.1 • Version 15
            </p>
          </div>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
    </footer>
  );
}