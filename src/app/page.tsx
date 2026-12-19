import Link from "next/link";
import { db } from "@/lib/db";
import SiteHeader from "@/components/site-header";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const recentPosts = await db.post
    .findMany({
      where: { published: true, createdAt: { lte: new Date() } },
      orderBy: { createdAt: "desc" },
      take: 1,
    })
    .catch(() => []);

  const recentTestimonials = await db.testimonial
    .findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 2,
    })
    .catch(() => []);


  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Speak Fluidly",
    description:
      "One-to-one English coaching to help you speak fluently and confidently — for travel, work, and everyday life.",
    url: "https://speakfluidly.com",
    slogan: "Real English. Real Confidence.",
    areaServed: "Worldwide",
    founder: {
      "@type": "Person",
      jobTitle: "English Coach",
      description:
        "PGCE-qualified, native English speaking teacher with 17 years of international teaching experience across Ireland, Italy, Switzerland, Poland, China, Vietnam, Mexico, and Malawi.",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomePageContent recentPosts={recentPosts} recentTestimonials={recentTestimonials} />
    </>
  );
}

function HomePageContent({
  recentPosts,
  recentTestimonials,
}: {
  recentPosts: Awaited<ReturnType<typeof db.post.findMany>>;
  recentTestimonials: Awaited<ReturnType<typeof db.testimonial.findMany>>;
}) {
  return (
    <main>
      <SiteHeader showTagline />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
              One-to-One English Coaching
            </p>
            <h1 className="mt-4 font-display text-3xl leading-[1.15] tracking-tight text-ink sm:text-4xl md:text-5xl">
              Your personal English speaking coach — for travel, work, and everyday life.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70">
              Real conversation practice with a real teacher. No rigid textbook script —
              just focused coaching to help you speak fluently in the situations that
              actually matter to you.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-coral px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
              >
                Book a free 20-minute intro
              </Link>
              <Link
                href="/free-class"
                className="rounded-full bg-teal px-6 py-3 text-sm font-medium text-white shadow-md ring-4 ring-teal/20 transition-transform hover:-translate-y-0.5"
              >
                🎁 Get a free class
              </Link>
              <Link
                href="/level-check"
                className="text-sm font-medium text-ink/70 underline decoration-line underline-offset-4 hover:text-coral"
              >
                Not sure of your level? Take the free check →
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-6">
            <img src="/sf-icon.png" alt="" className="h-20 w-auto sm:h-28" />
            <ul className="w-full max-w-xs space-y-2.5">
              {[
                "Speak with confidence in everyday conversations",
                "Sound more professional in meetings and emails",
                "Improve your English for job interviews and career growth",
                "Sharpen your presentation and public speaking skills",
                "Build fluency at your own pace, one-to-one",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink/75">
                  <span className="mt-0.5 text-coral">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why learn with me directly */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Why learn directly with me</p>
          <h2 className="mt-3 font-display text-2xl text-ink md:text-3xl">A real teacher, not a tutor marketplace</h2>
          <p className="mt-3 max-w-2xl text-ink/65">Big tutoring apps are convenient, but you pay for the platform as well as the lessons. Learning with me directly is simpler, more personal and better value.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "The same teacher, every time", copy: "You learn with me from the first class to the last. I get to know your goals, your habits and what helps you most." },
              { title: "Your money goes to your lessons", copy: "No app taking a cut of every class. That's how a qualified, experienced teacher can offer lessons at this price." },
              { title: "Qualified and experienced", copy: "A PGCE-qualified native speaker with 17 years of teaching in eight countries and thousands of students." },
              { title: "Bring a friend for free", copy: "You pay per session, not per person, so learn with a partner, friend or colleague at no extra cost." },
              { title: "Try it for free", copy: "A free 20-minute intro call, plus a free class when you share Speak Fluidly with a friend." },
              { title: "Talk to me directly", copy: "No support tickets or middlemen. Message me with questions, and reschedule with 24 hours' notice." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="text-teal">✓</span>
                <h3 className="mt-2 font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="border-t border-line bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="font-display text-2xl text-ink md:text-3xl">Who this is for</h2>
          <p className="mt-3 max-w-xl text-ink/65">
            Wherever you need your English to actually work for you.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-wide text-coral">
                Everyday fluency
              </span>
              <h3 className="mt-3 font-display text-xl text-ink">Travel &amp; daily life</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Build the confidence to hold real conversations — ordering, chatting,
                making friends, and living life in English without hesitating.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-wide text-coral">
                Professional English
              </span>
              <h3 className="mt-3 font-display text-xl text-ink">Work &amp; career</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Speak clearly and confidently in meetings, interviews, presentations, and
                everyday workplace communication.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-wide text-coral">
                Exams &amp; academic
              </span>
              <h3 className="mt-3 font-display text-xl text-ink">Study &amp; certification</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Support for academic English and general exam preparation, taught by a
                qualified, internationally experienced teacher.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Your teacher</p>
              <h2 className="mt-3 font-display text-2xl text-ink">Qualified. Experienced. Practical.</h2>
              <Link href="/about" className="mt-4 inline-block text-sm text-teal hover:underline">
                Meet your teacher →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wide text-coral">Qualification</span>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  PGCE-qualified teacher with additional degrees in Computer Science and
                  Business — a structured, practical approach to language coaching.
                </p>
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wide text-coral">Experience</span>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  17 years teaching internationally across 8 countries, working with
                  students of every age, background, and starting level.
                </p>
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wide text-coral">Approach</span>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Real conversation, not rote memorisation. Every session is built around
                  what you actually need to say and where you need to say it.
                </p>
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wide text-coral">Flexibility</span>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Sessions arranged around your schedule, entirely online, wherever you are
                  in the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog teaser */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl text-ink md:text-3xl">Tips</h2>
            <Link href="/blog" className="text-sm text-teal hover:underline">
              View all
            </Link>
          </div>

          {recentPosts.length === 0 ? (
            <p className="mt-8 text-sm text-ink/60">
              Nothing published yet — new notes will appear here.
            </p>
          ) : (
            <div className="mt-8 max-w-xl md:mt-10">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block rounded-xl border border-line bg-white/50 p-6 transition-colors hover:border-coral"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wide text-teal">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg text-ink group-hover:text-coral">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink/65">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials teaser */}
      <section className="border-t border-line bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl text-ink md:text-3xl">Testimonials</h2>
            <Link href="/testimonials" className="text-sm text-teal hover:underline">
              View all
            </Link>
          </div>

          {recentTestimonials.length === 0 ? (
            <p className="mt-8 text-sm text-ink/60">
              No testimonials yet — check back soon.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2">
              {recentTestimonials.map((t) => (
                <div key={t.id} className="rounded-2xl border border-line bg-paper p-6">
                  <p className="text-sm leading-relaxed text-ink/80">"{t.message}"</p>
                  <p className="mt-4 font-display text-sm text-ink">
                    {t.name}
                    {(t.company || t.context) && (
                      <span className="text-ink/50 font-body">
                        {" — "}
                        {[t.company, t.context].filter(Boolean).join(", ")}
                      </span>
                    )}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-ink/50 md:flex-row">
          <span>© {new Date().getFullYear()} Speak Fluidly.</span>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="/blog" className="hover:text-coral">
              Tips
            </Link>
            <Link href="/testimonials" className="hover:text-coral">
              Testimonials
            </Link>
            <Link href="/pricing" className="hover:text-coral">
              Pricing
            </Link>
            <Link href="/faq" className="hover:text-coral">FAQ</Link>
            <Link href="/free-class" className="hover:text-coral">Free class</Link>
            <Link href="/hotels" className="hover:text-coral">For hotels</Link>
            <Link href="/about" className="hover:text-coral">
              About
            </Link>
            <Link href="/contact" className="hover:text-coral">
              Contact
            </Link>
            <Link href="/login" className="hover:text-coral">
              Teacher login
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
