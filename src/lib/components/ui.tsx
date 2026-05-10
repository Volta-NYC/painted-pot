import Image from "next/image"
import Link from "next/link"
import { Card, ImageAsset, SiteLink, isExternalLink } from "@/lib/content"

export function SmartLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  if (isExternalLink(href)) {
    return (
      <a className={className} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        {children}
      </a>
    )
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  )
}

export function LinkButton({ link, variant = "primary" }: { link: SiteLink; variant?: "primary" | "secondary" | "ghost" }) {
  const classes = {
    primary:
      "group inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-extrabold uppercase tracking-[0.22em] text-cream shadow-[0_18px_45px_rgba(20,32,49,0.26)] transition duration-300 hover:-translate-y-1 hover:bg-teal focus:outline-none focus:ring-4 focus:ring-gold/40",
    secondary:
      "group inline-flex items-center justify-center rounded-full border border-ink/15 bg-white/80 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.22em] text-ink shadow-[0_14px_32px_rgba(20,32,49,0.12)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-teal hover:text-teal focus:outline-none focus:ring-4 focus:ring-gold/30",
    ghost:
      "group inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-extrabold uppercase tracking-[0.2em] text-teal transition hover:text-terracotta focus:outline-none focus:ring-4 focus:ring-gold/30",
  }

  return (
    <SmartLink href={link.href} className={classes[variant]}>
      <span>{link.label}</span>
      <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">-&gt;</span>
    </SmartLink>
  )
}

export function ImageFrame({ image, className = "", priority = false }: { image: ImageAsset; className?: string; priority?: boolean }) {
  return (
    <div className={`image-frame relative overflow-hidden rounded-[2rem] bg-clay/20 ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority={priority} />
    </div>
  )
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.34em] text-terracotta">{children}</p>
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow ? <SectionEyebrow>{eyebrow}</SectionEyebrow> : null}
      <h2 className="font-display text-4xl font-black leading-tight text-ink md:text-5xl">{title}</h2>
      {intro ? <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-ink/68">{intro}</p> : null}
    </div>
  )
}

export function InfoCard({ card, tall = false }: { card: Card; tall?: boolean }) {
  const body = (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-white/82 shadow-[0_24px_70px_rgba(20,32,49,0.10)] backdrop-blur transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(20,32,49,0.18)]">
      {card.image ? (
        <div className={`relative overflow-hidden ${tall ? "h-72" : "h-56"}`}>
          <Image src={card.image.src} alt={card.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        {card.meta ? <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-teal">{card.meta}</p> : null}
        <h3 className="font-display text-2xl font-black leading-tight text-ink">{card.title}</h3>
        {card.body ? <p className="mt-3 text-base leading-7 text-ink/68">{card.body}</p> : null}
        {card.bullets ? (
          <ul className="mt-5 space-y-3 text-sm leading-6 text-ink/72">
            {card.bullets.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {card.href && card.cta ? (
          <div className="mt-auto pt-6">
            <SmartLink href={card.href} className="inline-flex items-center text-sm font-extrabold uppercase tracking-[0.22em] text-terracotta transition hover:text-teal">
              {card.cta} <span className="ml-2">-&gt;</span>
            </SmartLink>
          </div>
        ) : null}
      </div>
    </article>
  )

  return body
}

export function FeatureStat({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/72 px-5 py-4 text-sm font-bold text-ink/78 shadow-[0_12px_32px_rgba(20,32,49,0.08)] backdrop-blur">
      {label}
    </div>
  )
}
