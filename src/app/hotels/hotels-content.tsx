import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { copy, type Lang } from "./copy";

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function LanguageSwitch({ lang }: { lang: Lang }) {
  const base = "rounded-full px-3 py-1 text-sm font-semibold";
  const on = `${base} bg-coral text-white`;
  const off = `${base} text-ink/70 hover:text-coral`;
  return (
    <nav aria-label="Language" className="flex justify-end">
      <div className="flex gap-1 rounded-full border border-line p-1">
        <Link href="/hotels" hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined} className={lang === "en" ? on : off}>
          English
        </Link>
        <Link href="/hotels/vi" hrefLang="vi" lang="vi" aria-current={lang === "vi" ? "page" : undefined} className={lang === "vi" ? on : off}>
          Tiếng Việt
        </Link>
      </div>
    </nav>
  );
}

export default function HotelsContent({ lang }: { lang: Lang }) {
  const c = copy[lang];
  // Fredoka and IBM Plex Mono lack full Vietnamese support, so the Vietnamese page uses Inter throughout
  const display = lang === "vi" ? "font-body font-semibold tracking-tight" : "font-display";
  const mono = lang === "vi" ? "font-body font-semibold" : "font-mono";
  return (
    <main lang={lang} className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-6 pt-6">
        <LanguageSwitch lang={lang} />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-6 md:pb-20 md:pt-10">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-14">
          <div className="min-w-0 flex-1">
            <p className={`${mono} text-xs uppercase tracking-[0.2em] text-teal`}>{c.eyebrow}</p>
            <h1 className={`mt-4 ${display} text-4xl leading-tight md:text-5xl`}>{c.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-ink/70">{c.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-coral px-6 py-3 font-semibold text-white hover:opacity-90">
                {c.ctaPrimary}
              </Link>
              <a href="#programme" className="rounded-full bg-mist px-6 py-3 font-semibold text-teal hover:bg-teal/10">
                {c.ctaSecondary}
              </a>
            </div>
          </div>
          <div className="w-full max-w-sm shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/barry-devine.jpg" alt={c.photoAlt} className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <p className="mt-3 text-sm text-ink/70">
              <span className="font-semibold text-ink">Barry Devine</span> · {c.photoCaption}
            </p>
          </div>
        </div>
      </section>

      {/* Why a real teacher */}
      <section className="bg-mist px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${display} text-3xl md:text-4xl`}>{c.whyTitle}</h2>
          <p className="mt-3 max-w-2xl text-ink/70">{c.whyLead}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-line bg-paper p-6">
                <h3 className={`${display} text-xl`}>{r.title}</h3>
                <p className="mt-2 text-ink/70">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 className={`${display} text-3xl md:text-4xl`}>{c.topicsTitle}</h2>
        <div className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.topics.map((t) => (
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
            <h2 className={`${display} text-3xl md:text-4xl`}>{c.howTitle}</h2>
            <ol className="mt-8 space-y-6">
              {c.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 ${display} text-lg`}>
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
            <p className={`${mono} text-xs uppercase tracking-[0.2em] text-teal`}>{c.programmeLabel}</p>
            <p className={`mt-3 ${display} text-3xl`}>{c.price}</p>
            <p className="mt-1 text-sm text-ink/70">{c.priceNote}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {c.included.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="mt-6 block rounded-full bg-teal px-6 py-3 text-center font-semibold text-white hover:opacity-90">
              {c.ctaPrimary}
            </Link>
          </div>
        </div>
      </section>

      {/* Teacher */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          <div className="min-w-0 flex-1">
            <h2 className={`${display} text-3xl md:text-4xl`}>{c.teacherTitle}</h2>
            <p className="mt-4 text-ink/70">{c.teacherBio}</p>
            <Link href="/about" className="mt-4 inline-block font-semibold text-teal hover:text-coral">
              {c.moreAbout}
            </Link>
          </div>
          <figure className="min-w-0 flex-1 rounded-2xl bg-mist p-7">
            <blockquote lang="en" className={`${display} text-xl leading-snug`}>
              “Barry is very friendly, patient, and professional. He explains things clearly and always makes me feel
              comfortable asking questions.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-ink/60">{c.quoteCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 rounded-3xl bg-mist px-6 py-14 text-center">
          <h2 className={`${display} text-3xl md:text-4xl`}>{c.finalTitle}</h2>
          <p className="max-w-xl text-ink/70">{c.finalText}</p>
          <Link href="/contact" className="mt-2 rounded-full bg-coral px-6 py-3 font-semibold text-white hover:opacity-90">
            {c.ctaPrimary}
          </Link>
        </div>
      </section>
    </main>
  );
}
