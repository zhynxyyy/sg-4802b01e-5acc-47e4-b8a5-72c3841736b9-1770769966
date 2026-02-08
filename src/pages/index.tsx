import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Download } from "@/components/Download";
import { Modules } from "@/components/Modules";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SEO 
        title="Krypton Client - Advanced DonutSMP Addon"
        description="The most advanced DonutSMP addon. PvP, Automation, Utility. 50+ modules, 100% free and open source for Minecraft 1.21.1."
        image="/og-image.png"
      />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Features />
          <Download />
          <Modules />
        </main>
        <Footer />
      </div>
    </>
  );
}