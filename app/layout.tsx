import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Yamada Taro - Senior Blockchain & Web3 Engineer",
  description:
    "Senior Blockchain & Web3 Engineer with 8 years of experience in DeFi, smart contracts, and cross-chain solutions. $250M+ TVL secured.",
  keywords: "blockchain, web3, solidity, rust, defi, smart contracts, ethereum, cosmos, solana",
  authors: [{ name: "Yamada Taro" }],
  creator: "Yamada Taro",
  openGraph: {
    title: "Yamada Taro - Senior Blockchain & Web3 Engineer",
    description:
      "Senior Blockchain & Web3 Engineer with 8 years of experience in DeFi, smart contracts, and cross-chain solutions.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
