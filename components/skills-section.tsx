"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Code, Shield, Layers, Globe } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      icon: Code,
      title: "Smart Contract Development",
      description: "Building secure and efficient blockchain applications",
      skills: [
        { name: "Solidity", level: 95 },
        { name: "Rust", level: 90 },
        { name: "CosmWasm", level: 85 },
        { name: "ERC Standards", level: 95 },
      ],
    },
    {
      icon: Layers,
      title: "Blockchain Protocols",
      description: "Deep expertise across multiple blockchain ecosystems",
      skills: [
        { name: "Ethereum", level: 95 },
        { name: "Cosmos SDK", level: 90 },
        { name: "Solana", level: 85 },
        { name: "Layer-2 Solutions", level: 88 },
      ],
    },
    {
      icon: Globe,
      title: "Cross-Chain & Interoperability",
      description: "Connecting different blockchain networks seamlessly",
      skills: [
        { name: "IBC Protocol", level: 92 },
        { name: "Hermes Relayer", level: 88 },
        { name: "Bridge Solutions", level: 85 },
        { name: "Multi-Chain Architecture", level: 90 },
      ],
    },
    {
      icon: Shield,
      title: "Security & Testing",
      description: "Ensuring robust and secure blockchain applications",
      skills: [
        { name: "Smart Contract Auditing", level: 90 },
        { name: "Gas Optimization", level: 92 },
        { name: "Fuzzing & Testing", level: 88 },
        { name: "Security Best Practices", level: 95 },
      ],
    },
  ]

  const certifications = [
    "Trail of Bits Security Audit",
    "CertiK Smart Contract Audit",
    "Cosmos SDK Certified Developer",
    "Ethereum Foundation Grant Recipient",
  ]

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Technical Expertise</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Comprehensive skills across the blockchain and web3 technology stack
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <IconComponent className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                      {category.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="group-hover:text-foreground transition-colors duration-300">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="space-y-2 hover:bg-primary/5 p-2 rounded-md transition-all duration-300 cursor-pointer group/skill"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium group-hover/skill:text-primary transition-colors duration-300">
                            {skill.name}
                          </span>
                          <span className="text-sm text-muted-foreground group-hover/skill:text-primary transition-colors duration-300">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress
                          value={skill.level}
                          className="h-2 group-hover/skill:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="bg-accent/5 border-accent/20 hover:bg-accent/10 hover:border-accent/40 hover:shadow-xl hover:scale-105 transition-all duration-500 cursor-pointer group">
          <CardHeader>
            <CardTitle className="text-center group-hover:text-primary transition-colors duration-300">
              Security Certifications & Audits
            </CardTitle>
            <CardDescription className="text-center group-hover:text-foreground transition-colors duration-300">
              Recognized expertise in blockchain security and best practices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap justify-center gap-3">
              {certifications.map((cert) => (
                <Badge
                  key={cert}
                  variant="secondary"
                  className="text-sm py-2 px-4 hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 cursor-pointer"
                >
                  {cert}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
