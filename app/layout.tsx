

import type { Metadata, Viewport } from "next"
import { Special_Elite, Courier_Prime } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import './globals.css'
import { images } from "@/lib/cloudinary"

const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special-elite",
})

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
})

export const metadata: Metadata = {
  title: "Charmi's Portfolio",
  description:
    "A vintage typewriter-themed portfolio by Charmi Solanki - Web Developer & Designer",
    icons: {
    icon: images.favicon,
  },
}

export const viewport: Viewport = {
  themeColor: "#f5efe6",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${specialElite.variable} ${courierPrime.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}