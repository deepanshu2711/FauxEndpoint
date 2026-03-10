import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FolderGit2,
  Plus,
  MoreHorizontal,
  Search,
  Globe,
  Trash2,
  ExternalLink,
  Settings2,
  Activity,
  ArrowRight,
} from "lucide-react";

// Mock Data
const projects = [
  {
    id: "prj_1",
    name: "E-Commerce Mobile App",
    endpoints: 12,
    env: "Production",
    color: "bg-emerald-500",
    created: "Oct 24, 2025",
    requests: "45.2k",
  },
  {
    id: "prj_2",
    name: "Admin Dashboard UI",
    endpoints: 8,
    env: "Staging",
    color: "bg-amber-500",
    created: "Nov 02, 2025",
    requests: "12.8k",
  },
  {
    id: "prj_3",
    name: "Auth Service Mock",
    endpoints: 4,
    env: "Development",
    color: "bg-zinc-500",
    created: "Nov 15, 2025",
    requests: "842",
  },
  {
    id: "prj_4",
    name: "Marketing Site CMS",
    endpoints: 15,
    env: "Production",
    color: "bg-emerald-500",
    created: "Jan 04, 2026",
    requests: "104k",
  },
  {
    id: "prj_5",
    name: "Legacy API Wrapper",
    endpoints: 2,
    env: "Archived",
    color: "bg-red-500",
    created: "Aug 12, 2025",
    requests: "0",
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* --- PAGE HEADER --- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
            Projects
          </h1>
          <p className="text-zinc-400 text-sm">
            Manage your mock API workspaces and environments.
          </p>
        </div>
      </div>

      {/* --- TOOLBAR / FILTERS --- */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 pb-6 border-b border-white/5">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            placeholder="Search projects by name or ID..."
            className="pl-9 bg-zinc-950/50 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-primary/50 h-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge
            variant="secondary"
            className="bg-white/10 hover:bg-white/20 text-white cursor-pointer px-3 py-1.5 rounded-md transition-colors"
          >
            All Projects
          </Badge>
          <Badge
            variant="outline"
            className="border-white/10 text-zinc-400 hover:text-white cursor-pointer px-3 py-1.5 rounded-md transition-colors bg-zinc-950/50"
          >
            Production
          </Badge>
          <Badge
            variant="outline"
            className="border-white/10 text-zinc-400 hover:text-white cursor-pointer px-3 py-1.5 rounded-md transition-colors bg-zinc-950/50"
          >
            Development
          </Badge>
        </div>
      </div>

      {/* --- PROJECTS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <Card className="bg-transparent border-dashed border-2 border-white/10 rounded-xl hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer flex flex-col items-center justify-center text-center min-h-[240px] shadow-none">
          <CardContent className="p-6 flex flex-col items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center text-zinc-400">
              <Plus className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Create New Project
              </h3>
              <p className="text-sm text-zinc-500 mt-1 max-w-[200px] mx-auto">
                Setup a new workspace for your mock endpoints.
              </p>
            </div>
          </CardContent>
        </Card>
        {projects.map((project) => (
          <Card
            key={project.id}
            className="bg-zinc-950/40 border-white/10 rounded-xl hover:border-white/20 hover:bg-zinc-900/40 transition-all group flex flex-col shadow-none"
          >
            <CardContent className="p-5 flex flex-col flex-1">
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-black border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <div>
                    <Link
                      href={`/projects/${project.id}`}
                      className="font-semibold text-zinc-100 hover:text-white text-base hover:underline decoration-white/30 underline-offset-4"
                    >
                      {project.name}
                    </Link>
                    <div className="text-xs text-zinc-500 font-mono mt-1">
                      {project.id}
                    </div>
                  </div>
                </div>

                {/* Actions Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-zinc-500 hover:text-white hover:bg-white/10 -mr-2"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-48 bg-zinc-950 border-white/10 text-zinc-300"
                  >
                    <DropdownMenuItem className="hover:bg-white/10 hover:text-white cursor-pointer">
                      <ExternalLink className="h-4 w-4 mr-2" /> Open Project
                    </DropdownMenuItem>
                    <DropdownMenuItem className="hover:bg-white/10 hover:text-white cursor-pointer">
                      <Settings2 className="h-4 w-4 mr-2" /> Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuItem className="text-red-400 hover:bg-red-500/10 hover:text-red-400 cursor-pointer">
                      <Trash2 className="h-4 w-4 mr-2" /> Delete Project
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Card Stats */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/5 my-auto">
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Endpoints</div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-300">
                    <Globe className="h-3.5 w-3.5 text-zinc-500" />
                    {project.endpoints}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">
                    Requests (30d)
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-300">
                    <Activity className="h-3.5 w-3.5 text-zinc-500" />
                    {project.requests}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between mt-4 pt-1">
                <Badge
                  variant="outline"
                  className="bg-black/50 text-zinc-300 border-white/10 flex items-center gap-1.5 py-1"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${project.color}`}
                  />
                  {project.env}
                </Badge>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500">
                    {project.created}
                  </span>
                  {/* Subtle hover arrow */}
                  <Link href={`/projects/${project.id}`}>
                    <div className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-white">
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* --- "CREATE NEW" EMPTY STATE CARD --- */}
      </div>
    </div>
  );
}
