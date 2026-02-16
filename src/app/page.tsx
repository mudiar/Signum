import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-signum-navy text-signum-white">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 md:px-10 md:pt-16 lg:px-16">
        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-signum-navy-light/80 px-3 py-1 text-xs font-medium text-signum-grey ring-1 ring-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-signum-pink" />
              Athlete centered culture intelligence
            </div>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Give your athletes a voice.
              <span className="block text-signum-grey">
                Turn narratives into culture-shifting actions.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-signum-grey sm:text-lg">
              Signum is an AI powered platform that translates athletes&apos;
              anonymous narratives into actionable insights that improve team
              culture, wellbeing, and on-field performance.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#request-demo"
                className="inline-flex items-center justify-center rounded-full bg-signum-pink px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_24px_rgba(236,72,153,0.4)] transition hover:bg-signum-pink-hover"
              >
                Request a demo
              </a>
              <a
                href="#problem"
                className="inline-flex items-center justify-center text-sm font-medium text-signum-grey hover:text-signum-white"
              >
                See what coaches are missing
                <span className="ml-1 text-lg" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a
                href="/product"
                className="inline-flex items-center justify-center text-sm font-medium text-signum-grey hover:text-signum-white"
              >
                How it works
              </a>
            </div>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-signum-grey-dim">
              For any competitive sports team: NCAA, pro, Olympic &amp; Paralympic, club, and more
            </p>
          </div>

          <div className="rounded-3xl border border-signum-pink/20 bg-gradient-to-b from-signum-blue/15 via-signum-navy-card to-signum-navy p-6 shadow-[0_0_60px_rgba(59,130,246,0.15)] md:p-7">
            <h2 className="text-sm font-semibold text-signum-white">
              Team Culture Snapshot
            </h2>
            <p className="mt-2 text-xs text-signum-grey-dim">
              Anonymous athlete narratives, synthesized into a clear, coach-ready dashboard.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl bg-signum-navy-light/80 p-4">
                <p className="text-xs text-signum-grey-dim">Culture score</p>
                <p className="mt-2 text-3xl font-semibold text-signum-pink">
                  8.7
                  <span className="ml-1 text-xs font-normal text-signum-grey">
                    / 10
                  </span>
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Trending up over last 4 weeks
                </p>
              </div>
              <div className="flex flex-col justify-between rounded-2xl bg-signum-navy-light/80 p-4">
                <div>
                  <p className="text-xs text-signum-grey-dim">Top themes</p>
                  <ul className="mt-2 space-y-1 text-xs">
                    <li className="flex items-center justify-between text-signum-grey">
                      Trust in staff
                      <span className="rounded-full bg-signum-pink/15 px-2 py-0.5 text-[10px] text-signum-pink">
                        improving
                      </span>
                    </li>
                    <li className="flex items-center justify-between text-signum-grey">
                      Workload
                      <span className="rounded-full bg-signum-blue/20 px-2 py-0.5 text-[10px] text-signum-blue-light">
                        monitor
                      </span>
                    </li>
                    <li className="flex items-center justify-between text-signum-grey">
                      Communication
                      <span className="rounded-full bg-signum-pink/15 px-2 py-0.5 text-[10px] text-signum-pink">
                        strong
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-signum-navy-light/90 p-4 text-xs text-signum-grey">
              <p className="font-medium text-signum-white">
                Immediate action items for coaches
              </p>
              <ul className="mt-2 space-y-1 text-signum-grey-dim">
                <li>• 1:1 check ins with first years on role clarity.</li>
                <li>• Revisit training load for athletes reporting burnout.</li>
                <li>• Share back changes with team to reinforce trust.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section
          id="problem"
          className="scroll-mt-24 grid gap-10 rounded-3xl bg-signum-navy-card px-6 py-10 ring-1 ring-white/10 md:grid-cols-[1.4fr,2fr] md:px-10"
        >
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
              The Problem
            </h2>
            <p className="mt-3 text-2xl font-semibold text-signum-white">
              Teams obsess over metrics.
              <span className="block text-signum-grey">
                Athletes&apos; voices get sidelined.
              </span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-signum-grey">
              GPS, force plates, and box scores are easy to measure. Culture,
              trust, and wellbeing are not. As pressure around NIL, the transfer
              portal, and performance climbs, so does the cost of missing what
              your athletes are actually experiencing.
            </p>
            <blockquote className="mt-6 border-l-2 border-signum-pink/50 pl-5 text-base font-medium leading-snug text-signum-white">
              &ldquo;Nearly 1 in 5 U.S. college athletes reports abusive
              supervision by their coaches.&rdquo;
              <sup className="ml-0.5 font-normal text-signum-grey-dim" aria-label="Footnote">*</sup>
            </blockquote>
          </div>
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-signum-navy/80 p-4 ring-1 ring-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signum-grey-dim">
                What we hear from athletes
              </p>
              <ul className="mt-3 space-y-2 text-signum-grey">
                <li>• Their voices don&apos;t change decisions.</li>
                <li>• Relationships feel secondary to performance.</li>
                <li>• Speaking up can feel risky to their future.</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-signum-navy/80 p-4 ring-1 ring-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signum-grey-dim">
                The cost for programs
              </p>
              <ul className="mt-3 space-y-2 text-signum-grey">
                <li>• Nearly 1 in 5 report abusive supervision.</li>
                <li>• Erosion of trust and locker room fractures.</li>
                <li>• Increased transfer risk and retention challenges.</li>
              </ul>
            </div>
          </div>
          <p className="mt-6 text-[11px] leading-relaxed text-signum-grey-dim">
            * Based on survey research published in the British Journal of
            Sports Medicine reporting that approximately 18–19% of NCAA
            athletes experienced abusive supervision (BMJ Group, 2025).
          </p>
        </section>

        {/* Solution overview */}
        <section
          id="solution"
          className="scroll-mt-24 grid gap-10 md:grid-cols-[1.2fr,1.4fr] md:items-start"
        >
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
              The Signum Solution
            </h2>
            <p className="mt-3 text-2xl font-semibold text-signum-white">
              Anonymous narratives, translated into coachable insights.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-signum-grey">
              Signum gives athletes a safe way to share what they&apos;re
              experiencing, then uses multimodal AI to transform those
              reflections into trends, risks, and action items your staff can
              actually use.
            </p>
            <ol className="mt-6 space-y-4 text-sm text-signum-grey">
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-signum-pink/15 text-xs font-semibold text-signum-pink">
                  1
                </span>
                <div>
                  <p className="font-medium text-signum-white">Collect athlete narratives.</p>
                  <p className="mt-1 text-signum-grey">
                    Regular anonymous voice notes and reflections, tailored to
                    the rhythms of your season.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-signum-pink/15 text-xs font-semibold text-signum-pink">
                  2
                </span>
                <div>
                  <p className="font-medium text-signum-white">Analyze sentiment and themes.</p>
                  <p className="mt-1 text-signum-grey">
                    Multimodal AI looks at language, tone, and trends over time
                    to surface culture and wellbeing signals.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-signum-pink/15 text-xs font-semibold text-signum-pink">
                  3
                </span>
                <div>
                  <p className="font-medium text-signum-white">Deliver clear actions to staff.</p>
                  <p className="mt-1 text-signum-grey">
                    A team culture dashboard and concrete recommendations help
                    coaches respond quickly and close the loop with athletes.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Key features */}
          <div id="features" className="scroll-mt-24">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-grey-dim">
              Key Features
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-signum-navy-card p-4 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-signum-white">
                  Voice notes and reflections
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Simple, mobile friendly prompts that let athletes speak in
                  their own words and tone.
                </p>
              </div>
              <div className="rounded-2xl bg-signum-navy-card p-4 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-signum-white">
                  Regular check ins and deep dives
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Lightweight weekly pulses plus targeted deep dives around key
                  phases in your season.
                </p>
              </div>
              <div className="rounded-2xl bg-signum-navy-card p-4 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-signum-white">
                  AI driven sentiment analysis
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Multimodal models detect sentiment, tone, and themes, not just
                  keyword counts.
                </p>
              </div>
              <div className="rounded-2xl bg-signum-navy-card p-4 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-signum-white">
                  Team culture dashboard
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Culture and wellbeing indicators, trends over time, and
                  breakdowns by group or cohort.
                </p>
              </div>
              <div className="rounded-2xl bg-signum-navy-card p-4 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-signum-white">
                  Action plans for coaches
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Clear, evidence informed recommendations mapped to what your
                  athletes are saying.
                </p>
              </div>
              <div className="rounded-2xl bg-signum-navy-card p-4 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-signum-white">
                  Closed loop engagement
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Show athletes how their input shaped change, strengthening
                  trust and retention.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credibility */}
        <section
          id="credibility"
          className="scroll-mt-24 grid gap-8 rounded-3xl bg-signum-navy-card px-6 py-10 ring-1 ring-white/10 md:grid-cols-[1.3fr,1.7fr] md:px-10"
        >
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
              Why teams trust Signum
            </h2>
            <p className="mt-3 text-2xl font-semibold text-signum-white">
              Built with athletes, sports medicine, and psychology experts.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-signum-grey">
              Signum is designed with a sports equity and safeguarding lens,
              making it easier for programs to detect issues early, support
              wellbeing, and build environments where athletes can thrive.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl bg-signum-navy/80 p-4 ring-1 ring-white/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signum-grey-dim">
                  Stanford Pilot
                </p>
                <p className="mt-2 text-sm font-semibold text-signum-white">
                  Built with Stanford Football narratives
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Signum was built using narratives from transfer portal Stanford
                  football athletes to teach our AI system. It isn’t currently
                  live with Stanford but was developed and refined using their
                  narratives and demo.
                </p>
              </div>
              <p className="mt-3 text-[11px] text-signum-grey-dim">
                Those insights shape our best practices for high performance,
                high scrutiny teams.
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl bg-signum-navy/80 p-4 ring-1 ring-white/10">
              <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
                <Image
                  src="/images/product/SELYconstruction2-e1758045716164-980x551.png"
                  alt="Stanford Sports Equity Lab"
                  width={120}
                  height={66}
                  className="h-8 w-auto object-contain object-left"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signum-grey-dim">
                  Research backed
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-signum-white">
                  Grounded in sports science
                </p>
                <p className="mt-2 text-xs text-signum-grey">
                  Research is backed by the Stanford Sports Equity Lab. Built on
                  sports medicine and psychology research linking culture and
                  psychological safety to performance, retention, and athlete
                  health.
                </p>
              </div>
              <p className="mt-3 text-[11px] text-signum-grey-dim">
                Our models and recommendations are continuously reviewed with
                domain experts in safeguarding and sports equity.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          id="request-demo"
          className="scroll-mt-24 rounded-3xl bg-gradient-to-r from-signum-blue/20 via-signum-pink/15 to-signum-blue/10 px-6 py-10 ring-1 ring-signum-pink/40 md:px-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-signum-white">
                Any competitive sports team can request a demo.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-signum-grey">
                Whether you&apos;re NCAA, pro, Olympic &amp; Paralympic, club, or
                another high performance program. See how athlete narratives, AI
                insights, and a culture dashboard can help you build a safer,
                more connected, and more performant team.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="mailto:ytuakli@stanford.edu,mudiar@alumni.stanford.edu?subject=Request%20a%20Signum%20demo"
                className="inline-flex items-center justify-center rounded-full bg-signum-pink px-6 py-3 text-sm font-semibold text-white transition hover:bg-signum-pink-hover"
              >
                Request a demo
              </a>
              <p className="text-[11px] text-signum-grey-dim">
                Open to NCAA, professional, Olympic &amp; Paralympic, club, and
                any other competitive sports organization.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
