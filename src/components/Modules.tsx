import { Sword, Bot, Wrench, Eye, Crosshair, Footprints, Shield, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const moduleCategories = [
  {
    category: "PvP",
    icon: Sword,
    color: "brand-primary",
    modules: [
      "KillAura",
      "Velocity",
      "AutoCrystal",
      "Criticals",
      "AutoTotem",
      "BowAimbot",
      "Reach",
      "NoKnockback",
    ],
  },
  {
    category: "Automation",
    icon: Bot,
    color: "brand-secondary",
    modules: [
      "AutoFarm",
      "AutoMine",
      "AutoFish",
      "AutoEat",
      "AutoArmor",
      "ChestStealer",
      "InventoryManager",
      "AutoRespawn",
    ],
  },
  {
    category: "Movement",
    icon: Footprints,
    color: "brand-accent",
    modules: [
      "Flight",
      "Speed",
      "Sprint",
      "NoFall",
      "Jesus (WaterWalk)",
      "Spider",
      "Step",
      "LongJump",
    ],
  },
  {
    category: "Visuals",
    icon: Eye,
    color: "brand-primary",
    modules: [
      "ESP",
      "Tracers",
      "Nametags",
      "Freecam",
      "Fullbright",
      "NoRender",
      "StorageESP",
      "PlayerESP",
    ],
  },
  {
    category: "Utility",
    icon: Wrench,
    color: "brand-secondary",
    modules: [
      "NoBreakDelay",
      "FastPlace",
      "Scaffold",
      "AntiAFK",
      "ChestESP",
      "XRay",
      "Nuker",
      "AutoTool",
    ],
  },
  {
    category: "Combat",
    icon: Crosshair,
    color: "brand-accent",
    modules: [
      "AutoClicker",
      "TriggerBot",
      "AimAssist",
      "HitBoxes",
      "NoSlow",
      "KeepSprint",
      "AutoPot",
      "AutoSwitch",
    ],
  },
];

export function Modules() {
  return (
    <section id="modules" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-display font-black tracking-tight">
              50+ <span className="text-brand-primary">Modules</span>
            </h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              Comprehensive feature set covering all aspects of DonutSMP gameplay
            </p>
          </div>

          {/* Module Categories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moduleCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card
                  key={index}
                  className="group p-6 bg-surface/50 backdrop-blur-sm border-border/50 hover:border-brand-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/10"
                >
                  <div className="space-y-4">
                    {/* Category Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-lg bg-${category.color}/10 group-hover:scale-110 transition-transform`}>
                          <Icon className={`w-5 h-5 text-${category.color}`} />
                        </div>
                        <h3 className="text-xl font-display font-bold group-hover:text-brand-primary transition-colors">
                          {category.category}
                        </h3>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {category.modules.length}
                      </Badge>
                    </div>

                    {/* Module List */}
                    <div className="flex flex-wrap gap-2">
                      {category.modules.map((module, moduleIndex) => (
                        <Badge
                          key={moduleIndex}
                          variant="outline"
                          className="text-xs px-2.5 py-1 bg-background/50 border-border/50 hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-colors cursor-default"
                        >
                          {module}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Hover Glow */}
                  <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-xl bg-${category.color}/5 -z-10`} />
                </Card>
              );
            })}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            <div className="text-center p-6 rounded-lg bg-surface/30 border border-border/50">
              <div className="text-3xl font-display font-black text-brand-primary mb-2">50+</div>
              <div className="text-sm text-foreground/60 font-semibold">Total Modules</div>
            </div>
            <div className="text-center p-6 rounded-lg bg-surface/30 border border-border/50">
              <div className="text-3xl font-display font-black text-brand-secondary mb-2">6</div>
              <div className="text-sm text-foreground/60 font-semibold">Categories</div>
            </div>
            <div className="text-center p-6 rounded-lg bg-surface/30 border border-border/50">
              <div className="text-3xl font-display font-black text-brand-accent mb-2">100%</div>
              <div className="text-sm text-foreground/60 font-semibold">Customizable</div>
            </div>
            <div className="text-center p-6 rounded-lg bg-surface/30 border border-border/50">
              <div className="text-3xl font-display font-black text-brand-primary mb-2">v15</div>
              <div className="text-sm text-foreground/60 font-semibold">Latest Version</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}