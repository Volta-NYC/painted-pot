import type { Metadata } from "next"
import { Fraunces, Nunito_Sans } from "next/font/google"
import "./globals.css"
import Navbar from "@/lib/components/navbar"
import Footer from "@/lib/components/footer"
import ScrollWaveOverlay from "@/lib/components/scroll-wave-overlay"

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "900"],
})

const body = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "Painted Pot | Pottery Painting, Classes, Parties in Park Slope",
  description: "Painted Pot is a Park Slope pottery painting studio offering classes, camps, private lessons, parties, group events, and to-go art kits.",
  icons: {
    icon: "/images/apple-favicon.png",
    apple: "/images/apple-favicon.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-cream text-ink antialiased">
        <div className="site-shell min-h-screen overflow-x-hidden">
          <ScrollWaveOverlay />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
