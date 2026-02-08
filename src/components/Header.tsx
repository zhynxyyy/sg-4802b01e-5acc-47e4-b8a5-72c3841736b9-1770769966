import Link from "next/link";
import { Download, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Zap className="w-8 h-8 text-brand-primary group-hover:text-brand-secondary transition-colors" />
              <div className="absolute inset-0 blur-xl bg-brand-primary/30 group-hover:bg-brand-secondary/30 transition-colors" />
            </div>
            <span className="text-2xl font-display font-black tracking-tight">
              KRYPTON
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="#features" 
              className="text-sm font-semibold text-foreground/70 hover:text-brand-primary transition-colors"
            >
              Features
            </Link>
            <Link 
              href="#download" 
              className="text-sm font-semibold text-foreground/70 hover:text-brand-primary transition-colors"
            >
              Download
            </Link>
            <Link 
              href="#modules" 
              className="text-sm font-semibold text-foreground/70 hover:text-brand-primary transition-colors"
            >
              Modules
            </Link>
          </nav>

          <Button 
            asChild
            size="lg"
            className="bg-brand-primary hover:bg-brand-primary/90 text-background font-bold shadow-lg shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all"
          >
            <Link href="#download" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}