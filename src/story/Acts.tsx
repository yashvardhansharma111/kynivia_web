import { ArrowRight, Check, ScanLine, Sparkles, WifiOff } from 'lucide-react';
import Panel from './Panel';
import Heading from '../ui/Heading';
import Reveal from '../ui/Reveal';
import { useAccessibility } from '../context/AccessibilityContext';

/* ── 1. Opening ─────────────────────────────────────────────────────────── */

export function ActOpen() {
  const { reduceMotion } = useAccessibility();
  return (
    <Panel id="top">
      <Reveal>
        <span className="k-eyebrow">
          <Sparkles size={13} /> AI strength coach
        </span>
      </Reveal>

      <Heading
        as="h1"
        text="Train with a coach that adapts."
        accentFrom={4}
        className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
      />

      <Reveal delay={0.35}>
        <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
          Most plans are written once and never look at you again. This one reads
          every set you log and rewrites itself around it.
        </p>
      </Reveal>

      <Reveal delay={0.5}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#get-started" className="k-btn-primary group">
            Start free
            <ArrowRight
              size={18}
              className={reduceMotion ? '' : 'transition-transform group-hover:translate-x-1'}
            />
          </a>
          <a href="#adapt" className="k-btn-ghost">
            See the story
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.7}>
        <p className="mt-16 text-xs uppercase tracking-[0.2em] text-muted-dark">
          {reduceMotion ? 'Scroll to read' : 'Scroll ↓'}
        </p>
      </Reveal>
    </Panel>
  );
}

/* ── 2. The problem ─────────────────────────────────────────────────────── */

export function ActProblem() {
  return (
    <Panel id="problem" align="right">
      <Reveal>
        <span className="k-eyebrow">The problem</span>
      </Reveal>
      <Heading
        text="A PDF cannot tell you had a bad week."
        accentFrom={5}
        className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
      />
      <Reveal delay={0.3}>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          It does not know you slept badly, that the rack was taken, or that your
          shoulder has been complaining since Tuesday. So it asks for the same
          numbers anyway, and you quietly fall off it.
        </p>
      </Reveal>
    </Panel>
  );
}

/* ── 3. It adapts ───────────────────────────────────────────────────────── */

const ADAPT_ROWS = [
  { label: 'Bench press', was: '42.5 kg', now: '45 kg', dir: 'up' as const },
  { label: 'Back squat', was: '80 kg', now: '82.5 kg', dir: 'up' as const },
  { label: 'Overhead press', was: '35 kg', now: '32.5 kg', dir: 'down' as const },
];

export function ActAdapt() {
  return (
    <Panel id="adapt">
      <Reveal>
        <span className="k-eyebrow">What changes</span>
      </Reveal>
      <Heading
        text="It moves the numbers for you."
        accentFrom={2}
        className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
      />
      <Reveal delay={0.25}>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Lifts that moved easily go up. Lifts that stalled twice come back down.
          You never open a spreadsheet.
        </p>
      </Reveal>

      <div className="mt-10 w-full max-w-md space-y-2.5">
        {ADAPT_ROWS.map((r, i) => (
          <Reveal key={r.label} delay={0.35 + i * 0.12}>
            <div className="k-card flex items-center justify-between bg-ink-800/80 px-5 py-4 backdrop-blur-sm">
              <span className="text-sm font-semibold">{r.label}</span>
              <span className="flex items-center gap-2.5 text-sm">
                <span className="text-muted-dark line-through">{r.was}</span>
                <ArrowRight size={13} className="text-muted-dark" />
                <span
                  className={
                    r.dir === 'up' ? 'font-bold text-brand' : 'font-bold text-amber-400'
                  }
                >
                  {r.now}
                </span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}

/* ── 4. Form check ──────────────────────────────────────────────────────── */

const FORM_STEPS = [
  'Film a working set, phone propped side-on',
  'Pose tracking follows your joints rep by rep',
  'You get the one cue worth fixing first',
];

export function ActForm() {
  return (
    <Panel id="form" align="right">
      <Reveal>
        <span className="k-eyebrow">
          <ScanLine size={13} /> Form check
        </span>
      </Reveal>
      <Heading
        text="It watches the rep, not the number."
        accentFrom={3}
        className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
      />
      <ol className="mt-8 w-full max-w-md space-y-3">
        {FORM_STEPS.map((s, i) => (
          <Reveal key={s} delay={0.25 + i * 0.12}>
            <li className="k-card flex items-start gap-3.5 bg-ink-800/80 px-5 py-4 text-left backdrop-blur-sm">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-brand-edge bg-brand-dim text-xs font-bold text-brand">
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed text-muted">{s}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </Panel>
  );
}

/* ── 5. Offline ─────────────────────────────────────────────────────────── */

export function ActOffline() {
  return (
    <Panel id="offline" align="center">
      <Reveal>
        <span className="k-eyebrow">
          <WifiOff size={13} /> Built for dead zones
        </span>
      </Reveal>
      <Heading
        text="No signal in the basement. No problem."
        accentFrom={5}
        className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
      />
      <Reveal delay={0.3}>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
          Every set writes to your phone first and syncs when you surface. Close
          the app mid-session, lose signal entirely, swap devices — the workout is
          still exactly where you left it.
        </p>
      </Reveal>
    </Panel>
  );
}

/* ── 6. Pricing ─────────────────────────────────────────────────────────── */

const TIERS = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    features: [
      'Adaptive plans',
      'Full exercise library',
      'Logging & rest timers',
      'Works offline',
    ],
    featured: false,
    cta: 'Start free',
  },
  {
    name: 'Premium',
    price: '₹299',
    period: 'per month',
    features: [
      'Everything in Free',
      'Camera form checks',
      'Unlimited coach questions',
      'Weekly reports',
    ],
    featured: true,
    cta: 'Try 14 days free',
  },
];

export function ActPricing() {
  return (
    <Panel id="pricing" align="center" className="py-24">
      <Reveal>
        <span className="k-eyebrow">Pricing</span>
      </Reveal>
      <Heading
        text="Free is genuinely free."
        accentFrom={2}
        className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl"
      />

      <div className="mt-12 grid w-full gap-5 sm:grid-cols-2">
        {TIERS.map((t, i) => (
          <Reveal key={t.name} delay={0.2 + i * 0.12}>
            <div
              className={`relative h-full overflow-hidden rounded-2xl border bg-ink-800/85 p-7 text-left backdrop-blur-sm ${
                t.featured ? 'border-brand-edge' : 'border-ink-600'
              }`}
            >
              {t.featured && <div className="pointer-events-none absolute inset-0 k-gradient" />}
              <div className="relative">
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold">{t.price}</span>
                  <span className="text-sm text-muted-dark">{t.period}</span>
                </p>
                <ul className="mt-6 space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                      <Check size={15} className="mt-0.5 shrink-0 text-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#get-started"
                  className={`mt-7 w-full ${t.featured ? 'k-btn-primary' : 'k-btn-ghost'}`}
                >
                  {t.cta}
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}

/* ── 7. Close ───────────────────────────────────────────────────────────── */

export function ActClose() {
  const { reduceMotion } = useAccessibility();
  return (
    <Panel id="get-started" align="center">
      <Heading
        text="Your first session is a minute away."
        accentFrom={3}
        className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
      />
      <Reveal delay={0.3}>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
          Answer five questions and KYNIVA builds the plan. No card, no contract,
          no spreadsheet to maintain.
        </p>
      </Reveal>
      <Reveal delay={0.45}>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#" className="k-btn-primary group">
            Get KYNIVA free
            <ArrowRight
              size={18}
              className={reduceMotion ? '' : 'transition-transform group-hover:translate-x-1'}
            />
          </a>
          <a href="#top" className="k-btn-ghost">
            Back to the top
          </a>
        </div>
      </Reveal>
    </Panel>
  );
}
