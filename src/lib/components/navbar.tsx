"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { navGroups, studio, utilityLinks } from "@/lib/content"
import { LinkButton, SmartLink } from "@/lib/components/ui"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/84 shadow-[0_8px_40px_rgba(34,20,58,0.14)] backdrop-blur-xl">
      <div className="bg-ink text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-2 text-[11px] font-bold tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {utilityLinks.map((link) => (
              <SmartLink key={link.href} href={link.href} className="px-1 transition hover:text-gold">
                {link.label}
              </SmartLink>
            ))}
          </div>
          <p className="text-cream/82">{studio.address}</p>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-14 w-28 overflow-hidden">
            <Image
              src="/images/paintedpotlogo-transparent.png"
              alt="Painted Pot"
              fill
              sizes="112px"
              className="object-contain opacity-95 transition duration-300 group-hover:opacity-100"
              priority
            />
          </div>
          <span className="hidden font-display text-2xl font-black text-ink transition group-hover:text-terracotta sm:block">Painted Pot</span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          {navGroups.map((group) => (
            <div key={group.label} className="group relative">
              <SmartLink href={group.href} className="whitespace-nowrap rounded-full px-4 py-3 text-sm font-black tracking-[0.08em] text-ink/82 transition hover:bg-white hover:text-teal">
                <span className="inline-flex items-center gap-1.5">
                  <span>{group.label}</span>
                  <svg
                    className="h-3 w-3 text-gold transition-transform duration-200 group-hover:rotate-180"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M3.5 5.75L8 10.25L12.5 5.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </SmartLink>
              <div className="pointer-events-none absolute left-1/2 top-full z-[90] w-72 -translate-x-1/2 translate-y-3 rounded-[1.5rem] border border-ink/10 bg-white/95 p-3 opacity-0 shadow-[0_24px_60px_rgba(20,32,49,0.18)] backdrop-blur transition duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                {group.items.map((item) => (
                  <SmartLink key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 text-sm font-bold text-ink/72 transition hover:bg-gold/18 hover:text-ink">
                    {item.label}
                  </SmartLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <SmartLink
            href="/my-account"
            className="rounded-full border border-ink/14 bg-white/72 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-ink/76 transition hover:border-gold hover:text-teal"
          >
            Log in
          </SmartLink>
          <LinkButton link={{ label: "Reserve", href: studio.reservationHref, external: true }} />
        </div>

        <button
          type="button"
          className="rounded-full border border-ink/15 bg-white/80 px-4 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((current) => !current)}
        >
          Menu
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-ink/10 bg-cream px-5 pb-6 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-4 py-4 sm:grid-cols-2">
            {navGroups.map((group) => (
              <div key={group.label} className="rounded-[1.5rem] border border-ink/10 bg-white/76 p-4">
                <SmartLink href={group.href} className="inline-flex items-center gap-1.5 font-display text-xl font-black text-ink">
                  <span>{group.label}</span>
                  <svg className="h-3.5 w-3.5 text-gold" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 5.75L8 10.25L12.5 5.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </SmartLink>
                <div className="mt-3 grid gap-2">
                  {group.items.map((item) => (
                    <SmartLink key={item.href} href={item.href} className="rounded-xl px-3 py-2 text-sm font-bold text-ink/70 transition hover:bg-gold/20">
                      {item.label}
                    </SmartLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            <SmartLink
              href="/my-account"
              className="rounded-full border border-ink/14 bg-white/82 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-ink/76"
            >
              Log in
            </SmartLink>
          </div>
          <LinkButton link={{ label: "Reserve", href: studio.reservationHref, external: true }} />
        </div>
      ) : null}
    </header>
  )
}
