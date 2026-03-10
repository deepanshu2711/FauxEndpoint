import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FolderGit2,
  Activity,
  Terminal,
  MoreVertical,
  Globe,
  Clock,
  ArrowUpRight,
} from "lucide-react";

// In a real Next.js app, this would be in app/(dashboard)/page.tsx
export default function DashboardPage() {
  return (
    <div className="flex min-h-screen  text-white selection:bg-primary/30">
      {/* Dashboard Content */}
      <div className="flex-1    overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
              Overview
            </h1>
            <p className="text-zinc-400">
              Welcome back. Here is what's happening with your mock APIs.
            </p>
          </div>

          {/* --- STATS CARDS --- */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-zinc-950 border-white/10 rounded-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">
                  Total Projects
                </CardTitle>
                <FolderGit2 className="h-4 w-4 text-zinc-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">4</div>
                <p className="text-xs text-zinc-500 mt-1">+1 from last month</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-950 border-white/10 rounded-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">
                  Active Endpoints
                </CardTitle>
                <Globe className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">24</div>
                <p className="text-xs text-zinc-500 mt-1">
                  Across all environments
                </p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-950 border-white/10 rounded-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">
                  API Requests (30d)
                </CardTitle>
                <Activity className="h-4 w-4 text-zinc-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">142.5k</div>
                <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                  <ArrowUpRight className="h-3 w-3" /> 12% increase
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* --- RECENT PROJECTS --- */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white tracking-tight">
                  Recent Projects
                </h2>
                <Button
                  variant="link"
                  className="text-zinc-400 hover:text-white px-0"
                >
                  View all
                </Button>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  {
                    name: "E-Commerce Mobile App",
                    endpoints: 12,
                    env: "Production",
                    time: "2 hours ago",
                  },
                  {
                    name: "Admin Dashboard UI",
                    endpoints: 8,
                    env: "Staging",
                    time: "5 hours ago",
                  },
                  {
                    name: "Auth Service Mock",
                    endpoints: 4,
                    env: "Development",
                    time: "1 day ago",
                  },
                ].map((project, i) => (
                  <Card
                    key={i}
                    className="bg-zinc-950/50 border-white/10 rounded-xl hover:bg-zinc-900/50 transition-colors cursor-pointer group"
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                          <FolderGit2 className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">
                            {project.name}
                          </h3>
                          <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                            <span className="flex items-center gap-1">
                              <Globe className="h-3 w-3" /> {project.endpoints}{" "}
                              endpoints
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" /> Updated{" "}
                              {project.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          variant="outline"
                          className="bg-white/5 text-zinc-300 border-white/10 hidden sm:flex"
                        >
                          {project.env}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-zinc-400 hover:text-white"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* --- QUICK ACTIONS --- */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-white tracking-tight">
                Quick Actions
              </h2>

              <Card className="bg-zinc-950 border-white/10 rounded-xl hover:border-primary/50 transition-colors cursor-pointer group">
                <CardContent className="p-5 flex flex-col items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">
                      Create Endpoint
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Instantly generate a new mock JSON endpoint for your
                      frontend.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-950 border-white/10 rounded-xl hover:border-white/30 transition-colors cursor-pointer">
                <CardContent className="p-5 flex flex-col items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-white/5 text-zinc-300 border border-white/10 flex items-center justify-center">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">
                      New Project
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Group your endpoints into a dedicated workspace.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
