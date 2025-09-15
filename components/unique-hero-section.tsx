"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Code, Zap, Shield, Globe } from "lucide-react"

export function UniqueHeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  const roles = ["Blockchain Architect", "DeFi Protocol Engineer", "Smart Contract Auditor", "Web3 Innovation Leader"]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleNameClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-muted to-background">
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full animate-morphing hover:bg-primary/30 hover:scale-110 transition-all duration-500 cursor-pointer"
          onClick={() => scrollToSection("skills")}
        ></div>
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-secondary/30 animate-floating hover:bg-secondary/40 hover:scale-110 transition-all duration-500 cursor-pointer"
          onClick={() => scrollToSection("projects")}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-16 h-16 bg-accent/25 rounded-lg animate-pulse-glow hover:bg-accent/35 hover:scale-110 transition-all duration-500 cursor-pointer"
          onClick={() => scrollToSection("contact")}
        ></div>
        <div
          className="absolute top-1/3 right-1/3 w-20 h-20 bg-primary/15 transform rotate-45 animate-floating hover:bg-primary/25 hover:scale-110 transition-all duration-500 cursor-pointer"
          style={{ animationDelay: "2s" }}
          onClick={() => window.open("https://github.com", "_blank")}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-12 gap-8 min-h-screen items-center">
          {/* Left column - Main content */}
          <div className="col-span-12 lg:col-span-7 space-y-8">
            <div className={`space-y-6 ${isVisible ? "animate-slide-in-diagonal" : "opacity-0"}`}>
              <div className="flex items-center gap-4">
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm font-medium border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 cursor-pointer"
                  onClick={() => scrollToSection("contact")}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Available for Projects
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 cursor-pointer"
                  onClick={() => scrollToSection("skills")}
                >
                  8+ Years Experience
                </Badge>
              </div>

              <div className="space-y-4">
                <h1
                  className="text-5xl lg:text-7xl font-bold text-balance hover:scale-105 transition-transform duration-500 cursor-pointer"
                  onClick={handleNameClick}
                >
                  <span className="text-foreground hover:text-primary transition-colors duration-300">YAMADA</span>
                  <br />
                  <span className="text-primary hover:text-foreground transition-colors duration-300">TARO</span>
                </h1>

                <div className="h-16 flex items-center">
                  <h2
                    className="text-2xl lg:text-3xl font-semibold text-muted-foreground hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() => scrollToSection("projects")}
                  >
                    {roles[currentRole]}
                  </h2>
                </div>
              </div>

              <p className="text-xl text-muted-foreground max-w-2xl text-pretty leading-relaxed">
                Crafting the future of decentralized finance with{" "}
                <span className="text-primary font-semibold">$250M+ TVL secured</span> across Ethereum, Cosmos, and
                Solana ecosystems. Transforming complex blockchain challenges into elegant, secure solutions.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="px-8 py-6 text-lg font-semibold animate-pulse-glow hover:scale-110 hover:shadow-2xl hover:bg-primary/90 transition-all duration-300"
                  onClick={() => scrollToSection("projects")}
                >
                  <Code className="w-5 h-5 mr-2" />
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-lg bg-transparent hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:shadow-xl transition-all duration-300"
                  onClick={() => scrollToSection("contact")}
                >
                  <Globe className="w-5 h-5 mr-2" />
                  Let's Connect
                </Button>
              </div>
            </div>
          </div>

          {/* Right column - Interactive elements */}
          <div className="col-span-12 lg:col-span-5 space-y-8">
            <div
              className={`${isVisible ? "animate-slide-in-diagonal" : "opacity-0"}`}
              style={{ animationDelay: "0.5s" }}
            >
              <div
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-2xl hover:shadow-3xl hover:scale-105 hover:bg-card/90 transition-all duration-500 group cursor-pointer"
                onClick={() => scrollToSection("skills")}
              >
                <h3 className="text-2xl font-bold mb-6 text-center group-hover:text-primary transition-colors duration-300">
                  Core Expertise
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Shield, label: "Smart Contracts", value: "Solidity, Rust", section: "skills" },
                    { icon: Zap, label: "DeFi Protocols", value: "$250M+ TVL", section: "projects" },
                    { icon: Globe, label: "Cross-Chain", value: "IBC, Bridges", section: "projects" },
                    { icon: Code, label: "Auditing", value: "Zero Critical Issues", section: "skills" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="bg-muted/50 rounded-xl p-4 hover:bg-primary/20 hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer group/item"
                      onClick={(e) => {
                        e.stopPropagation()
                        scrollToSection(item.section)
                      }}
                    >
                      <item.icon className="w-8 h-8 text-primary mb-2 group-hover/item:scale-125 group-hover/item:text-primary-foreground transition-all duration-300" />
                      <h4 className="font-semibold text-sm group-hover/item:text-primary-foreground transition-colors duration-300">
                        {item.label}
                      </h4>
                      <p className="text-xs text-muted-foreground group-hover/item:text-primary-foreground/80 transition-colors duration-300">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { metric: "$250M+", label: "Total Value Locked", delay: "1s", section: "projects" },
                { metric: "20K+", label: "Active Wallets", delay: "1.5s", section: "projects" },
                { metric: "50+", label: "Partner Integrations", delay: "2s", section: "contact" },
              ].map((achievement, index) => (
                <div
                  key={index}
                  className={`bg-card/60 backdrop-blur-sm rounded-xl p-6 border border-border/30 shadow-lg hover:shadow-2xl hover:scale-110 hover:bg-card/80 hover:-translate-y-2 transition-all duration-500 cursor-pointer group ${isVisible ? "animate-slide-in-diagonal" : "opacity-0"}`}
                  style={{ animationDelay: achievement.delay }}
                  onClick={() => scrollToSection(achievement.section)}
                >
                  <div className="text-3xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                    {achievement.metric}
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-125 hover:text-primary transition-all duration-300 cursor-pointer"
          onClick={() => scrollToSection("skills")}
        >
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  )
}
