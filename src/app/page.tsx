import Image from "next/image";
import WaitlistForm from "./waitlist-form";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-navy">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-navy/10 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Image
              src="/kwanda logo full dark.png"
              alt="Kwanda"
              width={140}
              height={40}
              priority
            />
          <a
            href="#waitlist"
            className="rounded-full bg-navy px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-light"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-navy/50">
            AI Agents for People &amp; Businesses
          </p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-navy sm:text-6xl md:text-7xl">
            Your full-time
            <br />
            AI workforce.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-navy/60">
            Kwanda deploys AI agents that work 24/7, don&apos;t complain, and
            think for themselves. Like hiring a team that never sleeps.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#waitlist"
              className="rounded-full bg-navy px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-navy-light"
            >
              Deploy Your Agent
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-navy/20 px-8 py-3.5 text-base font-medium text-navy transition-colors hover:bg-navy/5"
            >
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="how-it-works" className="border-t border-navy/10 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Why Kwanda?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-navy/60">
            We don&apos;t just build chatbots. We deploy autonomous agents that
            actually get work done.
          </p>

          <div className="mt-16 grid gap-12 sm:grid-cols-3">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-xl font-bold text-navy">
                24/7
              </div>
              <h3 className="text-lg font-semibold text-navy">Always On</h3>
              <p className="mt-2 text-navy/60">
                Your AI agents work around the clock. No breaks, no downtime, no
                sick days. They&apos;re there when you need them.
              </p>
            </div>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-xl font-bold text-navy">
                AI
              </div>
              <h3 className="text-lg font-semibold text-navy">Thinks Independently</h3>
              <p className="mt-2 text-navy/60">
                Not just following scripts. Kwanda agents reason, adapt, and
                make decisions — like a real team member.
              </p>
            </div>
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-xl font-bold text-navy">
                ⚡
              </div>
              <h3 className="text-lg font-semibold text-navy">Zero Friction</h3>
              <p className="mt-2 text-navy/60">
                No hiring, no training, no management overhead. Deploy an agent
                and it gets to work immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Waitlist */}
      <section
        id="waitlist"
        className="border-t border-navy/10 bg-navy py-24"
      >
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to put AI to work?
          </h2>
          <p className="mt-4 text-white/60">
            Join the waitlist and be the first to deploy your own AI agent.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy/10 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-navy/40">
          &copy; {new Date().getFullYear()} Kwanda. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
