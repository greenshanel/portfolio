"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const openGitHub = () => {
    window.open("https://github.com", "_blank")
  }

  const openLinkedIn = () => {
    window.open("https://linkedin.com", "_blank")
  }

  const openEmail = () => {
    window.location.href = "mailto:greenshanel49@gmail.com"
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[url('/placeholder-cvbe2.png')] opacity-5 bg-center bg-cover" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="secondary" className="mb-6 text-sm font-medium">
          Senior Blockchain & Web3 Engineer
        </Badge>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-balance mb-6">
          <span className="text-foreground">Building the</span> <span className="text-primary">Decentralized</span>{" "}
          <span className="text-foreground">Future</span>
        </h1>

        <p className="text-xl sm:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
          8 years of expertise in DeFi protocols, smart contracts, and cross-chain solutions. Secured{" "}
          <span className="text-accent font-semibold">$250M+ TVL</span> with zero critical vulnerabilities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="text-lg px-8 py-6" onClick={scrollToProjects}>
            View Projects
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
          <div className="flex gap-4">
            <Button variant="outline" size="icon" onClick={openGitHub}>
              <Github className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={openLinkedIn}>
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={openEmail}>
              <Mail className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">8+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">$250M+</div>
            <div className="text-sm text-muted-foreground">TVL Secured</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">20K+</div>
            <div className="text-sm text-muted-foreground">Wallets Onboarded</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">0</div>
            <div className="text-sm text-muted-foreground">Critical Bugs</div>
          </div>
        </div>
      </div>
    </section>
  )
}
