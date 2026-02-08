import { Download as DownloadIcon, FileCode, Package, ExternalLink, ChevronRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const downloadFiles = [
  {
    name: "Krypton Client",
    file: "/krypton-client.jar",
    size: "680.07 KB",
    description: "Main client file for Minecraft 1.21.1",
    primary: true,
  },
  {
    name: "Dupev3",
    file: "/dupe-v3.jar",
    size: "245 KB",
    description: "Alternative dupe utility module",
    primary: true,
  },
  {
    name: "Fabric Loader",
    file: "fabric-installer.jar",
    size: "1.2 MB",
    description: "Required mod loader",
    primary: false,
    external: "https://fabricmc.net/use/installer/",
  },
  {
    name: "Fabric API",
    file: "fabric-api-0.100.0.jar",
    size: "2.8 MB",
    description: "Required dependency mod",
    primary: false,
    external: "https://modrinth.com/mod/fabric-api",
  },
];

const installSteps = [
  {
    step: 1,
    title: "Install Fabric Loader",
    description: "Download and run the Fabric installer for Minecraft 1.21.1",
  },
  {
    step: 2,
    title: "Download Dependencies",
    description: "Get Fabric API and place it in your mods folder",
  },
  {
    step: 3,
    title: "Install Krypton",
    description: "Download Krypton Client JAR and add it to your mods folder",
  },
  {
    step: 4,
    title: "Launch & Configure",
    description: "Start Minecraft with Fabric profile and press RightShift to open menu",
  },
];

export function Download() {
  return (
    <section id="download" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-50" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <Badge className="bg-brand-primary/20 text-brand-primary border-brand-primary/30 text-sm px-4 py-1.5">
              Latest Release
            </Badge>
            <h2 className="text-5xl md:text-6xl font-display font-black tracking-tight">
              Download <span className="text-brand-primary">Krypton v15</span>
            </h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              For Minecraft 1.21.1 • Updated February 2026 • 100% Free
            </p>
          </div>

          {/* Main Download CTA */}
          <div className="relative">
            <Card className="relative p-8 bg-gradient-to-br from-brand-primary/20 via-brand-secondary/10 to-transparent backdrop-blur-sm border-brand-primary/50 shadow-2xl shadow-brand-primary/30">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1 space-y-3 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3">
                    <Zap className="w-8 h-8 text-brand-primary" />
                    <h3 className="text-3xl font-display font-black">
                      Complete Package
                    </h3>
                  </div>
                  <p className="text-lg text-foreground/70">
                    Download the full Krypton Client bundle including all modules and utilities
                  </p>
                  <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-foreground/50">
                    <FileCode className="w-4 h-4" />
                    <span>krypton.zip</span>
                  </div>
                </div>
                
                <a href="/krypton.zip" download="krypton.zip">
                  <Button
                    size="lg"
                    className="bg-brand-primary hover:bg-brand-primary/90 text-background font-bold text-lg px-8 py-6 shadow-xl shadow-brand-primary/40 hover:shadow-2xl hover:shadow-brand-primary/50 transition-all hover:scale-105"
                  >
                    <DownloadIcon className="w-5 h-5 mr-2" />
                    Download Now
                  </Button>
                </a>
              </div>
              
              <div className="absolute inset-0 rounded-lg opacity-30 blur-3xl bg-brand-primary/30 -z-10" />
            </Card>
          </div>

          {/* Individual Download Cards */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-center text-foreground/70">
              Or download components individually
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {downloadFiles.map((file, index) => (
                <Card
                  key={index}
                  className={`relative p-6 bg-surface/50 backdrop-blur-sm border-border/50 transition-all duration-300 hover:-translate-y-1 ${
                    file.primary
                      ? "border-brand-primary/50 shadow-xl shadow-brand-primary/20"
                      : "md:col-span-2 hover:border-brand-secondary/30 hover:shadow-lg hover:shadow-brand-secondary/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        {file.primary ? (
                          <Package className="w-6 h-6 text-brand-primary" />
                        ) : (
                          <FileCode className="w-5 h-5 text-brand-secondary" />
                        )}
                        <div>
                          <h3 className={`font-display font-bold ${file.primary ? "text-xl" : "text-lg"}`}>
                            {file.name}
                          </h3>
                          <p className="text-sm text-foreground/50">{file.size}</p>
                        </div>
                      </div>
                      <p className="text-foreground/60">{file.description}</p>
                    </div>
                    
                    {file.external ? (
                      <a href={file.external} target="_blank" rel="noopener noreferrer">
                        <Button
                          size={file.primary ? "lg" : "default"}
                          className="bg-brand-secondary/20 hover:bg-brand-secondary/30 text-brand-secondary border border-brand-secondary/30"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Get
                        </Button>
                      </a>
                    ) : (
                      <a href={file.file} download>
                        <Button
                          size={file.primary ? "lg" : "default"}
                          className="bg-brand-primary hover:bg-brand-primary/90 text-background font-bold shadow-lg shadow-brand-primary/30"
                        >
                          <DownloadIcon className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </a>
                    )}
                  </div>
                  
                  {file.primary && (
                    <div className="absolute inset-0 rounded-lg opacity-50 blur-2xl bg-brand-primary/20 -z-10" />
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Installation Steps */}
          <div className="space-y-8">
            <h3 className="text-3xl font-display font-black text-center">
              Installation <span className="text-brand-secondary">Guide</span>
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {installSteps.map((step) => (
                <Card
                  key={step.step}
                  className="relative p-6 bg-surface/30 backdrop-blur-sm border-border/50 hover:border-brand-primary/30 transition-all group"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-brand-primary/20 border-2 border-brand-primary flex items-center justify-center font-display font-black text-xl text-brand-primary">
                    {step.step}
                  </div>
                  
                  <div className="space-y-3 pt-4">
                    <h4 className="font-display font-bold text-lg group-hover:text-brand-primary transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-sm text-foreground/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  
                  {step.step < 4 && (
                    <ChevronRight className="hidden lg:block absolute -right-8 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-primary/30" />
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Warning Notice */}
          <Card className="p-6 bg-brand-accent/10 border-brand-accent/30 backdrop-blur-sm">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-accent/20 flex items-center justify-center">
                <span className="text-brand-accent font-bold text-lg">!</span>
              </div>
              <div className="space-y-2">
                <h4 className="font-display font-bold text-brand-accent">Important Notice</h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Always download from official sources only. Be cautious of third-party sites claiming to offer "free" versions. 
                  Verify file checksums and use reputable antivirus software. Krypton Client is designed for DonutSMP server environment.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}