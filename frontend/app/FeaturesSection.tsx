// src/components/marketing/features.tsx
import { Card } from "@/components/ui/card";
import { Code, Share2, Zap, Layout } from "lucide-react";

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Main Feature - Large */}
          <Card className="md:col-span-8 p-8 bg-card flex flex-col justify-between overflow-hidden relative border-border/50">
            <div className="max-w-md">
              <h3 className="text-2xl font-bold mb-2">
                Visual Response Designer
              </h3>
              <p className="text-muted-foreground">
                Drag and drop JSON structures or use our AI to generate mock
                data based on your TypeScript interfaces.
              </p>
            </div>
            <div className="mt-8 rounded-lg border bg-muted/30 p-4 font-mono text-sm">
              <span className="text-primary">interface</span> User {"{"} <br />
              &nbsp;&nbsp;id:{" "}
              <span className="text-orange-400 text-xs tracking-widest italic">
                uuid()
              </span>
              ; <br />
              &nbsp;&nbsp;name:{" "}
              <span className="text-orange-400 text-xs tracking-widest italic">
                fullName()
              </span>
              ; <br />
              {"}"}
            </div>
          </Card>

          {/* Secondary Feature */}
          <Card className="md:col-span-4 p-8 border-border/50 bg-secondary/20">
            <Zap className="h-10 w-10 text-primary mb-6" />
            <h3 className="text-xl font-bold mb-2">Edge-Fast</h3>
            <p className="text-muted-foreground text-sm">
              Mock responses delivered from 200+ edge locations for zero
              latency.
            </p>
          </Card>

          {/* Three Small Features */}
          {[
            {
              icon: <Share2 />,
              title: "Team Collab",
              desc: "Shared project workspaces.",
            },
            {
              icon: <Code />,
              title: "SDKs",
              desc: "Native TS and Python helpers.",
            },
            {
              icon: <Layout />,
              title: "Admin UI",
              desc: "Auto-generated CMS for mocks.",
            },
          ].map((feat, i) => (
            <Card
              key={i}
              className="md:col-span-4 p-8 border-border/50 hover:bg-muted/50 transition-colors"
            >
              <div className="mb-4 text-primary">{feat.icon}</div>
              <h3 className="font-bold mb-1">{feat.title}</h3>
              <p className="text-muted-foreground text-sm">{feat.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
