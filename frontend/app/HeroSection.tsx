// src/components/marketing/hero.tsx
import { ChevronRight, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container px-6 mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-sm font-medium transition-colors hover:bg-muted mb-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
          v1.0 is now live
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </div>

        <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
          The{" "}
          <span className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
            Instant Backend
          </span>{" "}
          <br />
          for Frontend Devs.
        </h1>

        <p className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed">
          Skip the boilerplate. Mock complex REST APIs in seconds, collaborate
          with your team, and ship your UI without waiting for a single backend
          deployment.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Button
            size="lg"
            className="rounded-full px-8 shadow-lg shadow-primary/20"
          >
            Create Free Endpoint
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8">
            <Terminal className="mr-2 h-4 w-4" />
            View API Docs
          </Button>
        </div>

        {/* Social Proof / Logos */}
        <div className="w-full max-w-5xl border-t pt-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8">
            Used by engineers at
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale contrast-125">
            <span className="font-bold text-xl tracking-tighter italic">
              VECTRA
            </span>
            <span className="font-bold text-xl tracking-tighter">PRISMA</span>
            <span className="font-bold text-xl tracking-tighter italic">
              LUMINA
            </span>
            <span className="font-bold text-xl tracking-tighter">ORBIT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
