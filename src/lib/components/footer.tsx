import Image from "next/image"
import Link from "next/link"
import { footerAccessibility, navGroups, studio, utilityLinks } from "@/lib/content"
import { LinkButton, SmartLink } from "@/lib/components/ui"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0 opacity-18 geometry-pattern" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="relative mb-6 h-20 w-36 rounded-2xl bg-cream/95 p-2">
              <Image src="/images/paintedpotlogo.png" alt="Painted Pot" fill sizes="144px" className="object-contain p-2" />
            </div>
            <h2 className="font-display text-4xl font-black leading-tight">Make the next memory by hand.</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-cream/76">{studio.address}. Reserve studio time, plan a party, or bring home a to-go kit.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton link={{ label: "Reserve", href: studio.reservationHref, external: true }} />
              <LinkButton link={{ label: "Contact", href: "/contact" }} variant="secondary" />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.28em] text-gold">Explore</h3>
            <div className="mt-5 grid gap-2">
              {navGroups.flatMap((group) => group.items.slice(0, 2)).map((link) => (
                <SmartLink key={link.href} href={link.href} className="text-sm font-bold text-cream/72 transition hover:text-gold">
                  {link.label}
                </SmartLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.28em] text-gold">Details</h3>
            <div className="mt-5 grid gap-2 text-sm font-bold text-cream/72">
              <a className="transition hover:text-gold" href={`mailto:${studio.email}`}>{studio.email}</a>
              <a className="transition hover:text-gold" href={`tel:${studio.studioPhone}`}>{studio.studioPhone}</a>
              {utilityLinks.map((link) => (
                <SmartLink key={link.href} href={link.href} className="transition hover:text-gold">
                  {link.label}
                </SmartLink>
              ))}
              <SmartLink href={studio.giftCardHref} className="transition hover:text-gold">Purchase a gift card</SmartLink>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] border border-cream/12 bg-cream/6 p-6 text-xs leading-6 text-cream/62">
          {footerAccessibility.map((paragraph) => (
            <p key={paragraph} className="mb-3 last:mb-0">{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-cream/12 pt-8 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Painted Pot. All Rights Reserved.</p>
          <Link href="https://www.novusnyc.org/" target="_blank" rel="noreferrer" className="font-bold text-[#F6B78D] transition hover:text-[#F6B78D]">
            Made by Novus
          </Link>
        </div>
      </div>
    </footer>
  )
}
