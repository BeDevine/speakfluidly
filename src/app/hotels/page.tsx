import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "English Coaching for Hotel Teams in Da Nang | Speak Fluidly",
  description:
    "On-site English speaking coaching for hotel and resort staff in Da Nang and Hoi An, with a PGCE-qualified native teacher. Book a free trial session for your team.",
  openGraph: {
    title: "English Coaching for Hotel Teams in Da Nang | Speak Fluidly",
    description: "On-site English speaking coaching for hotel and resort teams in Da Nang.",
  },
};

const reasons = [
  {
    title: "Real conversation, every session",
    text: "Staff spend the session speaking: role-plays, guest scenarios and live correction, not worksheets.",
  },
  {
    title: "Your hotel, your situations",
    text: "Sessions use your own check-in steps, menus, spa list and standards, so practice turns straight into better shifts.",
  },
  {
    title: "The same teacher each week",
    text: "One teacher who knows your team, tracks each person's progress and reports back to you.",
  },
];

const topics = [
  { title: "Check-in and check-out", text: "Welcomes, explaining the room, payments, late check-out." },
  { title: "Handling complaints", text: "Staying calm, apologising well and offering a fix." },
  { title: "Phone calls and messages", text: "Bookings, requests and clear replies on the phone and in chat." },
  { title: "Recommending and upselling", text: "Room upgrades, the spa, the restaurant and tours, naturally." },
  { title: "Directions and local tips", text: "Getting around Da Nang and Hoi An, beaches, food and transport." },
  { title: "Small talk with guests", text: "The friendly chat that turns a stay into a five-star review." },
];

const steps = [
  { title: "A free trial session at your hotel", text: "I meet your team, hear them speak and agree the goals with you." },
  { title: "A programme built around your hotel", text: "Regular on-site sessions, scheduled around shifts and busy seasons." },
  { title: "Progress you can see", text: "A short monthly report for managers or HR on each group's progress." },
];

const included = [
  "Small groups, so everyone speaks",
  "Regular on-site sessions, planned around shifts",
  "Material built from your hotel's own standards",
  "Monthly progress report",
  "Invoice for your accounts team",
];

function Check({ className = "text-teal" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`mt-0.5 h-5 w-5 shrink-0 ${className}`}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function HotelsPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-14">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
              On-site English coaching for hotel teams in Da Nang
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Front-desk English your guests will notice
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink/70">
              Live speaking practice for reception, concierge, restaurant and spa staff, at your hotel, with a
              qualified native teacher. Built around the conversations your team has every day.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-coral px-6 py-3 font-semibold text-white hover:opacity-90"
              >
                Book a free trial session
              </Link>
              <a
                href="#programme"
                className="rounded-full bg-mist px-6 py-3 font-semibold text-teal hover:bg-teal/10"
              >
                See the programme
              </a>
            </div>
          </div>
          <div className="w-full max-w-sm shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/barry-devine.jpg"
              alt="Barry Devine, English teacher"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <p className="mt-3 text-sm text-ink/70">
              <span className="font-semibold text-ink">Barry Devine</span> · PGCE-qualified teacher · 17 years, 8
              countries
            </p>
          </div>
        </div>
      </section>

      {/* Why a real teacher */}
      <section className="bg-mist px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl md:text-4xl">Why a real teacher, in the room</h2>
          <p className="mt-3 max-w-2xl text-ink/70">
            Apps can drill vocabulary. Guests judge your staff on how they speak: clearly, warmly and without
            freezing when something goes wrong.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-display text-xl">{r.title}</h3>
                <p className="mt-2 text-ink/70">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 className="font-display text-3xl md:text-4xl">What your team practises</h2>
        <div className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <div key={t.title} className="flex gap-3">
              <Check />
              <div>
                <p className="font-semibold">{t.title}</p>
                <p className="text-sm text-ink/70">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works + programme */}
      <section id="programme" className="scroll-mt-20 bg-coral px-6 py-16 text-white md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-3xl md:text-4xl">How it works</h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 font-display text-lg">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="text-white/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="w-full rounded-2xl bg-paper p-7 text-ink md:w-[400px] md:shrink-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Team programme</p>
            <p className="mt-3 font-display text-3xl">Price on request</p>
            <p className="mt-1 text-sm text-ink/70">Shaped around your team size and schedule.</p>
            <ul className="mt-5 space-y-2 text-sm">
              {included.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 block rounded-full bg-teal px-6 py-3 text-center font-semibold text-white hover:opacity-90"
            >
              Book a free trial session
            </Link>
          </div>
        </div>
      </section>

      {/* Teacher */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-3xl md:text-4xl">Your teacher</h2>
            <p className="mt-4 text-ink/70">
              I&apos;m Barry Devine, a PGCE-qualified native English teacher with 17 years of teaching in eight
              countries, including Vietnam, plus degrees in Computer Science and Business. I&apos;ve taught
              teenagers, university students and working professionals, and I focus on the English people actually
              use at work.
            </p>
            <Link href="/about" className="mt-4 inline-block font-semibold text-teal hover:text-coral">
              More about me →
            </Link>
          </div>
          <figure className="min-w-0 flex-1 rounded-2xl bg-mist p-7">
            <blockquote className="font-display text-xl leading-snug">
              “Barry is very friendly, patient, and professional. He explains things clearly and always makes me
              feel comfortable asking questions.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-ink/60">Thuy, student since 2022</figcaption>
          </figure>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 rounded-3xl bg-mist px-6 py-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Try one session with your team, free</h2>
          <p className="max-w-xl text-ink/70">
            Tell me your hotel and team size, and I&apos;ll come in for a free session so you can see how it works
            before you commit.
          </p>
          <Link
            href="/contact"
            className="mt-2 rounded-full bg-coral px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            Book a free trial session
          </Link>
        </div>
      </section>
    </main>
  );
}
