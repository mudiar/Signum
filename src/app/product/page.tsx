import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Signum works | Product",
  description:
    "Voice based athlete reflections, AI powered narrative sensing, privacy preserving analysis, and actionable team insights. Built for prevention and trust.",
};

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-signum-navy text-signum-white">
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-10 md:pt-16 lg:px-16">
        {/* Page nav */}
        <nav className="mb-16 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-semibold text-signum-pink transition-colors hover:text-signum-pink-hover"
            aria-label="Back to Signum home"
          >
            Signum
          </Link>
          <span className="text-signum-grey-dim">/</span>
          <span className="text-sm text-signum-grey">Product</span>
        </nav>

        {/* Intro */}
        <header className="mb-20">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-signum-white sm:text-4xl">
            How Signum works
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-signum-grey">
            Athletes share reflections in their own words. Our system turns those
            narratives into team level insights that coaches can act on, without
            surveillance, without naming individuals, and with a focus on
            prevention rather than reaction.
          </p>
        </header>

        {/* 1. Voice-Based Narrative Input */}
        <section
          id="voice-input"
          className="scroll-mt-24 border-t border-white/10 pt-14"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
            Voice based narrative input
          </h2>
          <p className="mt-4 text-xl font-medium text-signum-white">
            Athletes reflect in their own words, on a rhythm that fits the team.
          </p>
          <p className="mt-4 leading-relaxed text-signum-grey">
            Signum collects short voice notes and written reflections from
            athletes. Prompts are designed to invite genuine reflection: how
            they’re feeling, what’s working, what’s not, rather than survey
            boxes. Voice captures tone and emphasis that text alone can miss,
            which helps the system understand context without requiring long
            essays.
          </p>
          <ul className="mt-6 space-y-4 text-signum-grey">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-pink" />
              <span>
                <strong className="text-signum-white">Reflections, not surveys.</strong>{" "}
                Open ended prompts let athletes say what matters to them instead
                of choosing from predefined options.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-pink" />
              <span>
                <strong className="text-signum-white">Anonymous by design.</strong>{" "}
                Responses are not attributed to individuals in any output
                coaches or staff see. The goal is to surface team level patterns
                and reduce fear of speaking up.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-pink" />
              <span>
                <strong className="text-signum-white">Cadence that fits the season.</strong>{" "}
                Regular check ins can be weekly or biweekly; deeper reflection
                moments can be scheduled around key phases (e.g., pre season,
                post competition). Teams configure what works for them.
              </span>
            </li>
          </ul>
        </section>

        {/* 2. AI-Powered Narrative Sensing */}
        <section
          id="narrative-sensing"
          className="scroll-mt-24 border-t border-white/10 pt-14"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
            AI powered narrative sensing
          </h2>
          <p className="mt-4 text-xl font-medium text-signum-white">
            Tone, language, and emotional patterns are analyzed over time, not
            as one off snapshots.
          </p>
          <p className="mt-4 leading-relaxed text-signum-grey">
            The system uses multimodal AI to interpret what athletes share:
            not only the words they use but the way they’re said. Sentiment,
            stress indicators, and recurring themes are tracked across
            responses and over time, so trends become visible (e.g., a gradual
            shift in how workload or communication is described) rather than
            relying on a single moment in time.
          </p>
          <ul className="mt-6 space-y-4 text-signum-grey">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-blue" />
              <span>
                <strong className="text-signum-white">Tone and language.</strong>{" "}
                Voice and text are analyzed for emotional tone, certainty, and
                consistency with prior responses, informed by established
                research in language and affect.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-blue" />
              <span>
                <strong className="text-signum-white">Themes over time.</strong>{" "}
                Recurring topics (trust, communication, workload, belonging) are
                identified and trended so staff can see whether things are
                improving or need attention.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-blue" />
              <span>
                <strong className="text-signum-white">No individual profiling.</strong>{" "}
                Analysis is aimed at team level and subgroup patterns. The
                system is not built to label or diagnose individual athletes.
              </span>
            </li>
          </ul>
        </section>

        {/* 3. Privacy-Preserving Analysis */}
        <section
          id="privacy"
          className="scroll-mt-24 border-t border-white/10 pt-14"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
            Privacy preserving analysis
          </h2>
          <p className="mt-4 text-xl font-medium text-signum-white">
            No surveillance. No individual diagnosis. Aggregated, actionable
            insight only.
          </p>
          <p className="mt-4 leading-relaxed text-signum-grey">
            Signum is built so that coaches and administrators see team level
            indicators and trends, not who said what. Data is processed in a
            way that supports pattern recognition across the group while
            preventing reidentification. The aim is to improve culture and
            wellbeing without creating new risks for athletes who speak up.
          </p>
          <ul className="mt-6 space-y-4 text-signum-grey">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-pink" />
              <span>
                <strong className="text-signum-white">No surveillance.</strong>{" "}
                The product is not designed for real time monitoring or
                tracking of individuals. It is a reflection and insight tool,
                not a compliance or oversight mechanism.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-pink" />
              <span>
                <strong className="text-signum-white">No individual diagnosis.</strong>{" "}
                Outputs do not attach mental health or performance labels to
                specific athletes. They surface themes and trends so that
                staff can respond with appropriate support and policy, including
                referrals to qualified professionals when needed.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-pink" />
              <span>
                <strong className="text-signum-white">Evidence aligned safeguards.</strong>{" "}
                Design choices are informed by sports psychology and safeguarding
                research, with ongoing input from experts in athlete welfare and
                equity.
              </span>
            </li>
          </ul>
        </section>

        {/* 4. Actionable Outputs */}
        <section
          id="outputs"
          className="scroll-mt-24 border-t border-white/10 pt-14"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
            Actionable outputs
          </h2>
          <p className="mt-4 text-xl font-medium text-signum-white">
            Team level indicators, trends, and clear next steps for coaches.
          </p>
          <p className="mt-4 leading-relaxed text-signum-grey">
            What staff see is designed to be useful in practice: high level
            culture and wellbeing indicators, how they’re changing over time,
            and concrete action items. The goal is to close the loop: athletes
            share, the system synthesizes, and coaches can respond in ways that
            athletes can recognize, so trust in the process grows.
          </p>
          <ul className="mt-6 space-y-4 text-signum-grey">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-blue" />
              <span>
                <strong className="text-signum-white">Team level indicators.</strong>{" "}
                Dashboards show aggregate culture and wellbeing metrics (e.g.,
                trend direction, theme strength) so staff can see the big picture
                without drilling into individual identities.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-blue" />
              <span>
                <strong className="text-signum-white">Trends over time.</strong>{" "}
                Comparisons across weeks or phases help distinguish one off
                spikes from sustained shifts, so responses can be proportionate
                and evidence based.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signum-blue" />
              <span>
                <strong className="text-signum-white">Coach action items.</strong>{" "}
                Synthesized recommendations (e.g., “Consider 1:1 check ins on role
                clarity,” “Revisit load for athletes reporting burnout”) give
                staff a starting point for follow up without exposing who said
                what.
              </span>
            </li>
          </ul>
        </section>

        {/* 5. Continuous vs. Episodic Monitoring */}
        <section
          id="continuous-vs-episodic"
          className="scroll-mt-24 border-t border-white/10 pt-14"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-signum-pink">
            Continuous vs episodic monitoring
          </h2>
          <p className="mt-4 text-xl font-medium text-signum-white">
            Built for prevention and trend spotting, not only crisis response.
          </p>
          <p className="mt-4 leading-relaxed text-signum-grey">
            Signum supports both ongoing rhythm and targeted deep dives.
            Regular check ins create a baseline and make it easier to notice
            when something changes. Episodic moments (e.g., after a major
            competition or before a break) can be used to capture richer
            reflection when it’s most relevant. Together, this helps programs
            act earlier and reduce reliance on reactive, crisis driven
            interventions.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-signum-navy-card p-5 ring-1 ring-white/10">
              <p className="text-sm font-semibold text-signum-white">
                Continuous, preventative
              </p>
              <p className="mt-2 text-sm text-signum-grey">
                Steady cadence of reflections and synthesis so culture and
                wellbeing are part of the conversation all season. Early
                signals are easier to spot and address before they escalate.
              </p>
            </div>
            <div className="rounded-2xl bg-signum-navy-card p-5 ring-1 ring-white/10">
              <p className="text-sm font-semibold text-signum-white">
                Episodic, when it matters
              </p>
              <p className="mt-2 text-sm text-signum-grey">
                Deeper check ins around key moments (e.g., post event, transition
                periods) give staff a clearer picture when stakes are high, without
                replacing the need for qualified support in crisis situations.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-2xl bg-signum-navy-card px-6 py-8 ring-1 ring-white/10">
          <p className="text-lg font-medium text-signum-white">
            See how Signum could work for your program
          </p>
          <p className="mt-2 text-sm text-signum-grey">
            We’re happy to walk through the product and discuss fit for your
            team: NCAA, professional, Olympic & Paralympic, or any competitive
            sports organization.
          </p>
          <Link
            href="/#request-demo"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-signum-pink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-signum-pink-hover"
          >
            Request a demo
          </Link>
        </section>
      </main>
    </div>
  );
}
