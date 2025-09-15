"use client"

import { useState, useRef, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Calendar, MapPin, TrendingUp, Users, Shield } from "lucide-react"

const journeySteps = [
  {
    year: "2017-2018",
    title: "The Genesis",
    role: "Software Engineer → Blockchain Specialist",
    company: "Tech Consultancy Firm",
    description:
      "Discovered blockchain's potential while building traditional web apps. Delivered first Ethereum PoC for a major financial institution.",
    achievements: [
      "First smart contract deployment",
      "Multi-sig wallet implementation",
      "Technical documentation mastery",
    ],
    icon: Calendar,
    color: "from-orange-500 to-red-500",
  },
  {
    year: "2020-2022",
    title: "Enterprise Evolution",
    role: "Blockchain Engineer",
    company: "Enterprise Blockchain Solutions",
    description:
      "Scaled blockchain solutions for enterprise clients, processing 100K+ monthly transactions with 99.9% uptime.",
    achievements: ["100K+ monthly transactions", "99.9% uptime achievement", "Enterprise client onboarding"],
    icon: Shield,
    color: "from-indigo-500 to-purple-500",
  },
  {
    year: "2023-Present",
    title: "DeFi Mastery",
    role: "Senior Blockchain & Web3 Engineer",
    company: "Global DeFi Startup",
    description:
      "Leading innovation in decentralized finance, securing $250M+ TVL across multiple blockchain ecosystems.",
    achievements: ["$250M+ TVL secured", "Zero critical vulnerabilities", "50+ partner integrations"],
    icon: TrendingUp,
    color: "from-emerald-500 to-teal-500",
  },
]

export function InteractiveJourney() {
  const [activeStep, setActiveStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <Calendar className="w-4 h-4 mr-2" />
            Career Journey
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
            From Code to <span className="text-primary">Blockchain</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            An 8-year evolution from traditional software engineering to pioneering decentralized finance solutions
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/80 to-primary/60 transform lg:-translate-x-1/2"></div>

          <div className="space-y-16">
            {journeySteps.map((step, index) => {
              const Icon = step.icon
              const isLeft = index % 2 === 0

              return (
                <div
                  key={index}
                  className={`relative flex items-center ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"} flex-col lg:gap-16`}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  <div
                    className={`absolute left-8 lg:left-1/2 w-16 h-16 rounded-full bg-primary flex items-center justify-center transform lg:-translate-x-1/2 z-10 ${activeStep === index ? "animate-pulse-glow scale-110 shadow-lg shadow-primary/50" : ""} transition-all duration-300`}
                  >
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Content card */}
                  <Card
                    className={`w-full lg:w-5/12 p-8 ${isVisible ? "animate-slide-in-diagonal" : "opacity-0"} ${activeStep === index ? "shadow-2xl border-primary/50" : ""} transition-all duration-300 ml-24 lg:ml-0`}
                    style={{ animationDelay: `${index * 0.3}s` }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-sm font-medium">
                          {step.year}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {step.company}
                        </Badge>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                        <h4 className="text-lg text-primary font-semibold mb-3">{step.role}</h4>
                        <p className="text-muted-foreground text-pretty leading-relaxed">{step.description}</p>
                      </div>

                      <div className="space-y-2">
                        <h5 className="font-semibold text-sm flex items-center">
                          <Users className="w-4 h-4 mr-2" />
                          Key Achievements
                        </h5>
                        <ul className="space-y-1">
                          {step.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-center">
                              <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>

                  {/* Spacer for opposite side */}
                  <div className="hidden lg:block w-5/12"></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
