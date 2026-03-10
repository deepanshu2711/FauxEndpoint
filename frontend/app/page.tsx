import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Terminal,
  Code2,
  Globe,
  Zap,
  Share2,
  Layout,
  ArrowRight,
  Command,
  Check,
} from "lucide-react";

export default function LandingPage() {
  return (
    // We enforce black background and white text base for the true dark mode feel
    <div className="flex flex-col min-h-screen  text-white selection:bg-primary/30">
      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3 font-bold text-xl tracking-tighter">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/50 text-white shadow-lg shadow-primary/20">
              <Command className="h-4 w-4" />
            </div>
            <span>FauxEndpoint</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <Link
              href="#features"
              className="hover:text-white transition-colors"
            >
              Features
            </Link>
            <Link href="#docs" className="hover:text-white transition-colors">
              Documentation
            </Link>
            <Link
              href="#pricing"
              className="hover:text-white transition-colors"
            >
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex text-zinc-300 hover:text-white hover:bg-white/10"
            >
              Log in
            </Button>
            {/* High-contrast primary button */}
            <Button
              size="sm"
              className="rounded-full bg-white text-black hover:bg-zinc-200 px-5 font-semibold"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* --- HERO SECTION --- */}
        <section className="relative overflow-hidden pt-24 pb-20 md:pt-36 lg:pb-32">
          {/* Deep Dark Mode Glow */}
          <div className="absolute top-0 left-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[150px]" />

          <div className="container px-6 mx-auto flex flex-col items-center text-center">
            <Badge
              variant="outline"
              className="mb-8 rounded-full border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 backdrop-blur-sm"
            >
              <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse inline-block" />
              FauxEndpoint v2.0 is live
              <ChevronRight className="ml-1 h-3 w-3" />
            </Badge>

            <h1 className="max-w-5xl text-5xl font-extrabold tracking-tighter sm:text-7xl mb-8 bg-gradient-to-b from-white via-white/90 to-white/40 bg-clip-text text-transparent">
              Ship your frontend. <br />
              <span className="text-zinc-500">Fake the backend.</span>
            </h1>

            <p className="max-w-2xl text-lg text-zinc-400 mb-10 leading-relaxed font-medium">
              The absolute fastest way to generate mock REST APIs. Define your
              schema, get a production-grade URL, and unblock your UI
              development instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <Link
                href={"/dashboard"}
                className="rounded-full flex items-center bg-white text-black hover:bg-zinc-200 px-8 text-base font-semibold h-12 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
              >
                Start Mocking Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/10 bg-white/5  text-white px-8 text-base h-12 backdrop-blur-sm"
              >
                <Terminal className="mr-2 h-4 w-4" />
                Read the Docs
              </Button>
            </div>

            {/* Premium Code Editor Window */}
            <div className="relative w-full max-w-4xl mx-auto group perspective-[2000px]">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-primary/30 to-transparent blur-xl opacity-50" />
              <div className="relative rounded-xl border border-white/10 bg-[#0a0a0a] shadow-2xl overflow-hidden ring-1 ring-white/5">
                {/* Mac-style Window Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                    <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                    <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="text-xs font-mono text-zinc-500 flex items-center gap-2">
                    <Globe className="h-3 w-3" />
                    GET api.fauxendpoint.com/v1/users
                  </div>
                  <div className="w-12" /> {/* Spacer for centering */}
                </div>

                {/* Code Body */}
                <div className="py-4 text-left font-mono text-sm sm:text-base overflow-x-auto bg-[#0a0a0a]">
                  {/* Line 1 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      1
                    </span>
                    <span className="text-zinc-300">{"{"}</span>
                  </div>

                  {/* Line 2 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      2
                    </span>
                    <span className="pl-4">
                      <span className="text-emerald-400">"status"</span>
                      <span className="text-zinc-400">: </span>
                      <span className="text-amber-400">200</span>
                      <span className="text-zinc-400">,</span>
                    </span>
                  </div>

                  {/* Line 3 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      3
                    </span>
                    <span className="pl-4">
                      <span className="text-emerald-400">"data"</span>
                      <span className="text-zinc-400">: </span>
                      <span className="text-zinc-300">[</span>
                    </span>
                  </div>

                  {/* Line 4 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      4
                    </span>
                    <span className="pl-8">
                      <span className="text-zinc-300">{"{"} </span>
                      <span className="text-emerald-400">"id"</span>
                      <span className="text-zinc-400">: </span>
                      <span className="text-blue-400">"usr_1"</span>
                      <span className="text-zinc-400">, </span>
                      <span className="text-emerald-400">"role"</span>
                      <span className="text-zinc-400">: </span>
                      <span className="text-blue-400">"admin"</span>
                      <span className="text-zinc-300"> {"}"}</span>
                      <span className="text-zinc-400">,</span>
                    </span>
                  </div>

                  {/* Line 5 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      5
                    </span>
                    <span className="pl-8">
                      <span className="text-zinc-300">{"{"} </span>
                      <span className="text-emerald-400">"id"</span>
                      <span className="text-zinc-400">: </span>
                      <span className="text-blue-400">"usr_2"</span>
                      <span className="text-zinc-400">, </span>
                      <span className="text-emerald-400">"role"</span>
                      <span className="text-zinc-400">: </span>
                      <span className="text-blue-400">"user"</span>
                      <span className="text-zinc-300"> {"}"}</span>
                    </span>
                  </div>

                  {/* Line 6 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      6
                    </span>
                    <span className="pl-4 text-zinc-300">]</span>
                  </div>

                  {/* Line 7 */}
                  <div className="flex gap-4 px-4 py-0.5 hover:bg-white/5 transition-colors">
                    <span className="text-zinc-600 select-none text-right w-4">
                      7
                    </span>
                    <span className="text-zinc-300">{"}"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- FEATURES BENTO GRID --- */}
        <section id="features" className="py-24 relative">
          <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="container px-6 mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-white">
                Zero config. Maximum velocity.
              </h2>
              <p className="text-zinc-400 max-w-3xl mx-auto">
                Everything you need to simulate complex backend architecture
                without writing a single line of server code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[220px]">
              {/* Feature 1: The Big One */}
              <div className="md:col-span-8 md:row-span-2 rounded-2xl border border-white/10 bg-zinc-950 p-8 flex flex-col justify-between relative group overflow-hidden transition-all hover:border-white/20 hover:bg-zinc-900/50">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="z-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white">
                    <Layout className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">
                    Visual Schema Editor
                  </h3>
                  <p className="text-zinc-400 max-w-md leading-relaxed">
                    Construct deep JSON objects with our intuitive drag-and-drop
                    builder. Auto-generate realistic data types like UUIDs,
                    emails, and avatars on the fly.
                  </p>
                </div>

                {/* Abstract UI Representation */}
                <div className="relative mt-8 h-48 w-full rounded-t-xl border border-white/10 bg-black p-4 shadow-2xl translate-y-8 group-hover:translate-y-4 transition-transform duration-500">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div className="h-4 w-24 rounded bg-white/10" />
                      <div className="h-4 w-12 rounded bg-primary/40" />
                    </div>
                    <div className="flex items-center justify-between border-b border-white/5 pb-2 ml-4">
                      <div className="h-4 w-32 rounded bg-white/10" />
                      <div className="h-4 w-16 rounded bg-zinc-800" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature 2: High Speed */}
              <div className="md:col-span-4 md:row-span-1 rounded-2xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-center transition-all hover:bg-zinc-900/50">
                <Zap className="h-6 w-6 text-primary mb-4" />
                <h3 className="font-bold text-lg text-white mb-2">
                  Global Edge Network
                </h3>
                <p className="text-sm text-zinc-400">
                  Deployed to 30+ regions instantly. Your mocks reply in
                  &lt;15ms globally.
                </p>
              </div>

              {/* Feature 3: Teamwork */}
              <div className="md:col-span-4 md:row-span-1 rounded-2xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-center transition-all hover:bg-zinc-900/50">
                <Share2 className="h-6 w-6 text-white mb-4" />
                <h3 className="font-bold text-lg text-white mb-2">
                  Shared Workspaces
                </h3>
                <p className="text-sm text-zinc-400">
                  Collaborate with frontend, mobile, and QA teams in a single
                  project.
                </p>
              </div>

              {/* Feature 4: Custom Headers */}
              <div className="md:col-span-4 md:row-span-1 rounded-2xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-center transition-all hover:bg-zinc-900/50">
                <Code2 className="h-6 w-6 text-white mb-4" />
                <h3 className="font-bold text-lg text-white mb-2">
                  Advanced Routing
                </h3>
                <p className="text-sm text-zinc-400">
                  Support for dynamic parameters, wildcards, and custom HTTP
                  headers.
                </p>
              </div>

              {/* Feature 5: Public URLs */}
              <div className="md:col-span-8 md:row-span-1 rounded-2xl border border-white/10 bg-gradient-to-r from-zinc-900 to-black p-6 flex items-center justify-between overflow-hidden relative">
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary/10 to-transparent" />
                <div className="max-w-sm relative z-10">
                  <h3 className="font-bold text-xl text-white mb-2 flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    Live HTTPS Endpoints
                  </h3>
                  <p className="text-sm text-zinc-400">
                    Copy the URL and paste it straight into your frontend `.env`
                    file.
                  </p>
                </div>
                <div className="hidden sm:flex relative z-10 font-mono text-xs bg-black/50 p-4 rounded-lg border border-white/10 text-primary items-center gap-3">
                  https://api.fauxendpoint.com/v1/mock_72x...
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 hover:bg-white/10 text-white"
                  >
                    <Share2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- TESTIMONIALS --- */}
      <section
        id="testimonials"
        className="py-24 border-t border-white/5 bg-black"
      >
        <div className="container px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
              Loved by frontend engineers.
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Don't just take our word for it. See what the community is saying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Drasner",
                role: "Frontend Lead @ TechCorp",
                quote:
                  "FauxEndpoint eliminated our backend dependency bottleneck entirely. We ship UI components weeks faster now.",
              },
              {
                name: "Marko Denic",
                role: "Senior Engineer",
                quote:
                  "The edge-caching makes these mocks faster than our actual production APIs. The visual editor is a huge plus.",
              },
              {
                name: "Lee Robinson",
                role: "VP of Product",
                quote:
                  "A masterclass in developer experience. I created my first mock API in under 10 seconds. Highly recommended.",
              },
            ].map((test, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-white/10 bg-zinc-950/50 hover:bg-zinc-900/50 transition-colors"
              >
                <div className="flex text-primary mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon key={star} />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm mb-6 leading-relaxed">
                  "{test.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20" />
                  <div>
                    <p className="text-sm font-bold text-white">{test.name}</p>
                    <p className="text-xs text-zinc-500">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section className="py-32 relative overflow-hidden border-t border-white/5 bg-black">
        {/* Background Grid Pattern with fade mask */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Deep Primary Glow focused on the center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/20 blur-[120px] rounded-[100%] pointer-events-none" />

        <div className="container px-6 mx-auto relative z-10 flex flex-col items-center text-center">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter">
            Ready to{" "}
            <span className="bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent">
              stop waiting?
            </span>
          </h2>

          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Join thousands of developers building better frontends, faster. Get
            your mock API up and running in less than 60 seconds.
          </p>

          <div className="flex flex-col items-center gap-8">
            <Button
              size="lg"
              className="group rounded-full bg-white text-black hover:bg-zinc-200 px-8 h-14 text-base font-semibold shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-105"
            >
              Create your first endpoint
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>

            {/* Friction-reducing Guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" /> No credit card
                required
              </span>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-zinc-700" />
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" /> Free forever tier
              </span>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-zinc-700" />
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" /> Instant edge
                deployment
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/10 bg-black pt-16 pb-8">
        <div className="container px-6 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-b border-white/5 pb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 font-bold tracking-tighter text-lg mb-4 text-white">
                <Command className="h-5 w-5 text-primary" />
                <span>FauxEndpoint</span>
              </div>
              <p className="text-zinc-500 max-w-xs text-sm">
                The modern standard for API mocking. Built to accelerate
                frontend velocity.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Integrations
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">
                Resources
              </h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    API Reference
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Community
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-600">
            <p>© 2026 FauxEndpoint Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Simple internal component for the stars
function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4"
    >
      <path
        fillRule="evenodd"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
