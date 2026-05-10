import Image from "next/image"
import TypewriterHero from "@/lib/components/typewriter-hero"
import { homeEvents, homePrograms, studio } from "@/lib/content"
import { FeatureStat, InfoCard, LinkButton, SectionHeading, SmartLink } from "@/lib/components/ui"

const quickLinks = [
  { label: "Kids & Teen Classes", href: "/kids-teens-in-person-classes" },
  { label: "Kids & Teen Camps", href: "/camp" },
  { label: "Pottery Painting", href: "/walk-in-pottery-painting" },
  { label: "Private Parties", href: "/adult-parties" },
]

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-transparent pb-20 pt-3 md:pb-24 md:pt-6">
        <div className="absolute inset-0 opacity-60 geometry-pattern" aria-hidden="true" />
        <div className="absolute left-[-8rem] top-12 h-72 w-72 rounded-full bg-teal/30 blur-3xl" aria-hidden="true" />
        <div className="absolute right-[18%] top-24 h-56 w-56 rounded-full bg-plum/24 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-10 right-[-8rem] h-96 w-96 rounded-full bg-gold/28 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div className="animate-rise">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.34em] text-terracotta">Pottery Painting, Classes, Parties - Park Slope</p>
            <h1 className="font-display text-5xl font-black leading-[0.94] text-ink md:text-7xl lg:text-8xl">
              A Brooklyn art studio for hands-on joy.
              <TypewriterHero />
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72 md:text-xl">
              Reserve time to paint pottery, join a clay class, plan a birthday, send your child to camp, or bring the studio home with to-go kits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton link={{ label: "Reserve your spot", href: studio.reservationHref, external: true }} />
              <LinkButton link={{ label: "Explore programs", href: "/kids-teens-in-person-classes" }} variant="secondary" />
            </div>
            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              <FeatureStat label="Reservations required for studio visits" />
              <FeatureStat label={studio.address} />
            </div>
          </div>

          <div className="animate-float relative min-h-[34rem]">
            <div className="absolute left-0 top-8 h-72 w-[72%] overflow-hidden rounded-[2.5rem] border-[10px] border-white bg-white shadow-[0_30px_80px_rgba(20,32,49,0.20)]">
              <Image
                src="/images/parkslope-welcome.png"
                alt="Welcome to Painted Pot Park Slope"
                fill
                sizes="(max-width: 768px) 90vw, 38vw"
                className="object-contain p-2"
                priority
              />
            </div>
            <div className="absolute bottom-0 right-0 h-72 w-[62%] overflow-hidden rounded-[2.5rem] border-[10px] border-white bg-clay shadow-[0_30px_80px_rgba(20,32,49,0.20)]">
              <Image
                src="/images/painters.jpg"
                alt="Children painting at Painted Pot"
                fill
                sizes="(max-width: 768px) 75vw, 32vw"
                className="object-cover object-center"
                priority
              />
            </div>
            <div className="absolute right-8 top-0 rounded-[2rem] bg-plum px-6 py-5 text-cream shadow-[0_24px_50px_rgba(20,32,49,0.24)]">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-gold">Open studio</p>
              <p className="mt-2 max-w-[12rem] font-display text-2xl font-black leading-tight">Paint, sculpt, mosaic, celebrate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-10 relative z-10 px-5 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-ink/10 bg-white/88 p-5 shadow-[0_26px_70px_rgba(20,32,49,0.12)] backdrop-blur md:flex md:items-center md:justify-between md:p-7">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-terracotta">Studio reservation</p>
            <p className="mt-2 font-display text-2xl font-black text-ink">Reservations required at Park Slope.</p>
          </div>
          <div className="mt-5 md:mt-0">
            <LinkButton link={{ label: "Reserve Park Slope", href: studio.reservationHref, external: true }} />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Upcoming events" title="Workshops with a little extra magic" intro="Book hands-on studio workshops, paint nights, and seasonal classes." />
          <div className="grid gap-6 lg:grid-cols-3">
            {homeEvents.map((event) => (
              <InfoCard key={event.title} card={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/45">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="What you can make" title="Every path into the studio" intro="Choose classes, camps, parties, in-studio painting, and to-go projects." />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {homePrograms.map((program) => (
              <InfoCard key={program.title} card={program} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-8 text-cream shadow-[0_28px_80px_rgba(20,32,49,0.22)] md:p-10">
            <div className="absolute inset-0 opacity-20 geometry-pattern" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs font-black uppercase tracking-[0.34em] text-gold">Fast paths</p>
              <h2 className="mt-4 font-display text-4xl font-black leading-tight md:text-5xl">Find the right creative moment.</h2>
              <p className="mt-5 text-lg leading-8 text-cream/74">Classes, camps, studio painting, parties, and groups, all one click away.</p>
              <div className="mt-8 grid gap-3">
                {quickLinks.map((link) => (
                  <SmartLink key={link.href} href={link.href} className="rounded-2xl border border-cream/12 bg-cream/8 px-5 py-4 text-sm font-black uppercase tracking-[0.2em] text-cream transition hover:bg-cream hover:text-ink">
                    {link.label}
                  </SmartLink>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-ink/10 bg-white/84 p-7 shadow-[0_20px_60px_rgba(20,32,49,0.09)]">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-terracotta">Newsletter</p>
              <h3 className="mt-3 font-display text-3xl font-black text-ink">Stay up to date.</h3>
              <p className="mt-3 text-base leading-7 text-ink/66">Get updates on classes, events, camps, and new projects from the studio.</p>
              <form className="mt-6 grid gap-3" action="mailto:pottery@paintedpot.com" method="post">
                <label className="sr-only" htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="Email" className="rounded-full border border-ink/12 bg-cream px-5 py-3 text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/15" />
                <button type="submit" className="rounded-full bg-terracotta px-6 py-3 text-sm font-black uppercase tracking-[0.22em] text-white transition hover:-translate-y-1 hover:bg-teal">Join now</button>
              </form>
            </div>

            <div className="rounded-[2rem] border border-ink/10 bg-white/84 p-7 shadow-[0_20px_60px_rgba(20,32,49,0.09)]">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-terracotta">Gift cards</p>
              <h3 className="mt-3 font-display text-3xl font-black text-ink">Give a studio day.</h3>
              <p className="mt-3 text-base leading-7 text-ink/66">Purchase a gift card for painting or classes through the existing Square gift card page.</p>
              <div className="relative mt-6 h-44 overflow-hidden rounded-[1.5rem] bg-clay">
                <Image src="/images/PP-Giftcard.png" alt="Painted Pot gift card" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
              </div>
              <div className="mt-6">
                <LinkButton link={{ label: "Purchase gift card", href: studio.giftCardHref, external: true }} variant="secondary" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
