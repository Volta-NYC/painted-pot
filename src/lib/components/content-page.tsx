import Image from "next/image"
import { ContentPage, PageSection } from "@/lib/content"
import { FeatureStat, ImageFrame, InfoCard, LinkButton, SectionHeading, SmartLink } from "@/lib/components/ui"

function gridClass(columns?: "one" | "two" | "three" | "four") {
  if (columns === "one") return "grid-cols-1"
  if (columns === "four") return "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
  if (columns === "three") return "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
  return "grid-cols-1 lg:grid-cols-2"
}

function PageHero({ page }: { page: ContentPage }) {
  return (
    <section className="relative overflow-hidden rounded-b-[2.5rem] bg-cream pb-16 pt-12 md:pb-24 md:pt-20">
      <div className="absolute inset-0 opacity-55 geometry-pattern" aria-hidden="true" />
      <div className="absolute -right-36 top-16 h-80 w-80 rounded-full bg-gold/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-teal/18 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="animate-rise">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.38em] text-terracotta">{page.eyebrow}</p>
          <h1 className="max-w-4xl font-display text-5xl font-black leading-[0.95] text-ink md:text-7xl">{page.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70 md:text-xl">{page.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {page.cta ? <LinkButton link={page.cta} /> : null}
            {page.secondaryCta ? <LinkButton link={page.secondaryCta} variant="secondary" /> : null}
          </div>
        </div>

        {page.image ? (
          <div className="animate-float relative">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-terracotta/20" />
            <ImageFrame image={page.image} className="aspect-[4/3] border-[10px] border-white shadow-[0_30px_90px_rgba(20,32,49,0.22)]" priority />
          </div>
        ) : (
          <div className="hidden rounded-[2.5rem] border border-ink/10 bg-white/65 p-8 shadow-[0_30px_90px_rgba(20,32,49,0.12)] lg:block">
            <p className="font-display text-4xl font-black leading-tight text-teal">Everything you need in one creative home.</p>
          </div>
        )}
      </div>
    </section>
  )
}

function IntroSection({ section }: { section: Extract<PageSection, { type: "intro" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_0.88fr] lg:px-8">
        <div className="rounded-[2.5rem] border border-ink/10 bg-white/82 p-7 shadow-[0_24px_70px_rgba(20,32,49,0.10)] backdrop-blur md:p-10">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-terracotta">Overview</p>
          <h2 className="font-display text-4xl font-black leading-tight text-ink md:text-5xl">{section.title}</h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-ink/70">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {section.highlights ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {section.highlights.map((highlight) => (
                <FeatureStat key={highlight} label={highlight} />
              ))}
            </div>
          ) : null}
        </div>
        {section.image ? <ImageFrame image={section.image} className="min-h-[26rem] shadow-[0_28px_75px_rgba(20,32,49,0.16)]" /> : <DecorativePanel />}
      </div>
    </section>
  )
}

function DecorativePanel() {
  return (
    <div className="relative min-h-[24rem] overflow-hidden rounded-[2.5rem] border border-ink/10 bg-teal shadow-[0_28px_75px_rgba(20,32,49,0.16)]">
      <div className="absolute inset-0 opacity-25 geometry-pattern" />
      <div className="absolute inset-x-8 bottom-8 rounded-[2rem] bg-cream/92 p-7">
        <p className="font-display text-3xl font-black leading-tight text-ink">A warmer, clearer Painted Pot experience.</p>
      </div>
    </div>
  )
}

function CardsSection({ section }: { section: Extract<PageSection, { type: "cards" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title={section.title} intro={section.intro} />
        <div className={`grid gap-6 ${gridClass(section.columns)}`}>
          {section.cards.map((card) => (
            <InfoCard key={card.title} card={card} tall={section.columns === "one"} />
          ))}
        </div>
      </div>
    </section>
  )
}

function DetailsSection({ section }: { section: Extract<PageSection, { type: "details" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading title={section.title} intro={section.intro} />
        <div className="grid gap-4 sm:grid-cols-2">
          {section.items.map((item) => (
            <div key={`${item.label}-${item.value}`} className="rounded-[1.5rem] border border-ink/10 bg-white/82 p-5 shadow-[0_16px_40px_rgba(20,32,49,0.08)] backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-terracotta">{item.label}</p>
              <p className="mt-3 text-lg font-black leading-7 text-ink">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ListSection({ section }: { section: Extract<PageSection, { type: "list" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading title={section.title} intro={section.intro} />
        <ul className="grid gap-3 rounded-[2rem] border border-ink/10 bg-white/82 p-6 shadow-[0_20px_60px_rgba(20,32,49,0.09)] backdrop-blur md:grid-cols-2">
          {section.items.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-7 text-ink/72">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-terracotta" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ScheduleSection({ section }: { section: Extract<PageSection, { type: "schedule" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading title={section.title} intro={section.intro} />
        <div className="grid gap-4">
          {section.items.map((item) => {
            const inner = (
              <div className="rounded-[1.5rem] border border-ink/10 bg-white/84 p-5 shadow-[0_14px_38px_rgba(20,32,49,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(20,32,49,0.14)]">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-black text-ink">{item.title}</h3>
                    {item.meta ? <p className="mt-1 text-sm font-bold uppercase tracking-[0.18em] text-teal">{item.meta}</p> : null}
                    {item.body ? <p className="mt-2 text-base leading-7 text-ink/66">{item.body}</p> : null}
                  </div>
                  {item.href ? <span className="text-sm font-black uppercase tracking-[0.2em] text-terracotta">Register -&gt;</span> : null}
                </div>
              </div>
            )

            return item.href ? <SmartLink key={`${item.title}-${item.meta}`} href={item.href}>{inner}</SmartLink> : <div key={`${item.title}-${item.meta}`}>{inner}</div>
          })}
        </div>
      </div>
    </section>
  )
}

function ProseSection({ section }: { section: Extract<PageSection, { type: "prose" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div className="rounded-[2rem] border border-ink/10 bg-white/86 p-7 shadow-[0_20px_60px_rgba(20,32,49,0.09)] backdrop-blur md:p-10">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-terracotta">Details</p>
          <h2 className="font-display text-4xl font-black leading-tight text-ink">{section.title}</h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-ink/72">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function GallerySection({ section }: { section: Extract<PageSection, { type: "gallery" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title={section.title} intro={section.intro} />
        <div className="grid auto-rows-[16rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {section.images.map((image, index) => (
            <div key={`${image.src}-${index}`} className={`group relative overflow-hidden rounded-[1.5rem] bg-clay shadow-[0_16px_45px_rgba(20,32,49,0.12)] ${index % 7 === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StaffSection({ section }: { section: Extract<PageSection, { type: "staff" }> }) {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title={section.title} intro={section.intro} />
        <div className="grid gap-6">
          {section.members.map((member) => (
            <article key={member.name} className="grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white/84 shadow-[0_24px_70px_rgba(20,32,49,0.10)] md:grid-cols-[18rem_1fr]">
              <div className="relative min-h-[18rem] bg-clay">
                <Image src={member.image.src} alt={member.image.alt} fill sizes="(max-width: 768px) 100vw, 288px" className="object-cover" />
              </div>
              <div className="p-7 md:p-9">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-teal">{member.role}{member.pronouns ? ` | ${member.pronouns}` : ""}</p>
                <h3 className="mt-2 font-display text-3xl font-black text-ink">{member.name}</h3>
                <div className="mt-5 space-y-4 text-base leading-7 text-ink/70">
                  {member.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function renderSection(section: PageSection) {
  if (section.type === "intro") return <IntroSection key={section.title} section={section} />
  if (section.type === "cards") return <CardsSection key={section.title} section={section} />
  if (section.type === "details") return <DetailsSection key={section.title} section={section} />
  if (section.type === "list") return <ListSection key={section.title} section={section} />
  if (section.type === "schedule") return <ScheduleSection key={section.title} section={section} />
  if (section.type === "prose") return <ProseSection key={section.title} section={section} />
  if (section.type === "gallery") return <GallerySection key={section.title} section={section} />
  return <StaffSection key={section.title} section={section} />
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  return (
    <>
      <PageHero page={page} />
      {page.sections.map(renderSection)}
    </>
  )
}
