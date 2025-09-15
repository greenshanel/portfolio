"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, TrendingUp, Users, DollarSign, Shield, Zap, Globe, Lock, Coins } from "lucide-react"

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = ["All", "DeFi", "Infrastructure", "NFT & Gaming", "Enterprise"]

  const openGitHub = (projectTitle: string) => {
    // In a real app, these would be actual GitHub URLs
    window.open(`https://github.com/yamada-taro/${projectTitle.toLowerCase().replace(/\s+/g, "-")}`, "_blank")
  }

  const openLiveDemo = (projectTitle: string) => {
    // In a real app, these would be actual demo URLs
    window.open(`https://${projectTitle.toLowerCase().replace(/\s+/g, "-")}.demo.com`, "_blank")
  }

  const handleMetricClick = (metric: any, projectTitle: string) => {
    alert(`${metric.label}: ${metric.value} for ${projectTitle}`)
  }

  const handleTechClick = (tech: string) => {
    window.open(`https://www.google.com/search?q=${tech}+blockchain+documentation`, "_blank")
  }

  const projects = [
    // DeFi Projects
    {
      title: "Cross-Chain DeFi Protocol",
      description:
        "Led development of a multi-chain DeFi protocol enabling seamless asset transfers across Ethereum, Cosmos, and Solana ecosystems using IBC and custom bridge solutions.",
      image: "/defi-dashboard-charts.png",
      category: "DeFi",
      metrics: [
        { icon: DollarSign, label: "TVL", value: "$250M+" },
        { icon: Users, label: "Active Wallets", value: "20K+" },
        { icon: TrendingUp, label: "Gas Optimization", value: "35%" },
        { icon: Shield, label: "Security Audits", value: "2 Passed" },
      ],
      technologies: ["Solidity", "Rust", "CosmWasm", "IBC", "Hermes Relayer"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Automated Market Maker (AMM)",
      description:
        "Built a next-generation AMM with concentrated liquidity and dynamic fee structures, achieving 40% better capital efficiency than traditional AMMs.",
      image: "/automated-market-maker-interface-with-liquidity-po.jpg",
      category: "DeFi",
      metrics: [
        { icon: DollarSign, label: "Volume", value: "$150M+" },
        { icon: TrendingUp, label: "Capital Efficiency", value: "40%" },
        { icon: Users, label: "LP Providers", value: "5K+" },
        { icon: Zap, label: "Avg Slippage", value: "0.05%" },
      ],
      technologies: ["Solidity", "Uniswap V3", "Chainlink", "The Graph", "React"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Yield Farming Aggregator",
      description:
        "Developed an intelligent yield farming protocol that automatically optimizes returns across 15+ DeFi protocols with advanced risk management.",
      image: "/yield-farming-dashboard-with-multiple-protocols.jpg",
      category: "DeFi",
      metrics: [
        { icon: DollarSign, label: "Assets Managed", value: "$80M+" },
        { icon: TrendingUp, label: "Avg APY", value: "12.5%" },
        { icon: Shield, label: "Risk Score", value: "A+" },
        { icon: Users, label: "Farmers", value: "8K+" },
      ],
      technologies: ["Solidity", "Yearn", "Compound", "Aave", "TypeScript"],
      links: { github: "#", live: "#" },
    },

    // Infrastructure Projects
    {
      title: "Layer-2 Scaling Solution",
      description:
        "Architected a custom Layer-2 rollup solution using Optimistic rollups, achieving 1000x throughput improvement with 95% cost reduction.",
      image: "/layer-2-blockchain-network-visualization.jpg",
      category: "Infrastructure",
      metrics: [
        { icon: Zap, label: "TPS", value: "10K+" },
        { icon: DollarSign, label: "Cost Reduction", value: "95%" },
        { icon: Globe, label: "Finality Time", value: "2s" },
        { icon: Shield, label: "Security", value: "Ethereum-level" },
      ],
      technologies: ["Optimism", "Arbitrum", "Go", "Ethereum", "Merkle Trees"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Blockchain Oracle Network",
      description:
        "Built a decentralized oracle network providing real-world data to 200+ smart contracts with cryptographic proofs and economic incentives.",
      image: "/oracle-network-connecting-real-world-data-to-block.jpg",
      category: "Infrastructure",
      metrics: [
        { icon: Globe, label: "Data Feeds", value: "500+" },
        { icon: Users, label: "Connected dApps", value: "200+" },
        { icon: Zap, label: "Update Frequency", value: "30s" },
        { icon: Shield, label: "Uptime", value: "99.95%" },
      ],
      technologies: ["Chainlink", "Go", "PostgreSQL", "Kubernetes", "TEE"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Cross-Chain Bridge Protocol",
      description:
        "Developed a trustless cross-chain bridge supporting 8 blockchains with zero-knowledge proofs and automated liquidity management.",
      image: "/cross-chain-bridge-connecting-multiple-blockchains.jpg",
      category: "Infrastructure",
      metrics: [
        { icon: Globe, label: "Supported Chains", value: "8" },
        { icon: DollarSign, label: "Bridged Volume", value: "$500M+" },
        { icon: Zap, label: "Bridge Time", value: "5min" },
        { icon: Lock, label: "Security Model", value: "ZK Proofs" },
      ],
      technologies: ["Rust", "zk-SNARKs", "Cosmos IBC", "Polkadot", "Substrate"],
      links: { github: "#", live: "#" },
    },

    // NFT & Gaming Projects
    {
      title: "Dynamic NFT Gaming Platform",
      description:
        "Created a play-to-earn gaming ecosystem with evolving NFTs that change based on gameplay, featuring on-chain metadata and rarity mechanics.",
      image: "/gaming-nft-platform-with-evolving-characters.jpg",
      category: "NFT & Gaming",
      metrics: [
        { icon: Users, label: "Active Players", value: "25K+" },
        { icon: Coins, label: "NFTs Minted", value: "100K+" },
        { icon: DollarSign, label: "Trading Volume", value: "$15M+" },
        { icon: TrendingUp, label: "Player Retention", value: "65%" },
      ],
      technologies: ["Solidity", "ERC-721A", "Unity", "IPFS", "Polygon"],
      links: { github: "#", live: "#" },
    },
    {
      title: "NFT Marketplace & Royalties",
      description:
        "Built a comprehensive NFT marketplace with automated royalty distribution, fractional ownership, and advanced discovery algorithms.",
      image: "/nft-marketplace-with-digital-art-collections.jpg",
      category: "NFT & Gaming",
      metrics: [
        { icon: DollarSign, label: "Total Sales", value: "$50M+" },
        { icon: Users, label: "Creators", value: "10K+" },
        { icon: Coins, label: "Collections", value: "2K+" },
        { icon: TrendingUp, label: "Royalty Accuracy", value: "100%" },
      ],
      technologies: ["Solidity", "ERC-2981", "Next.js", "IPFS", "OpenSea API"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Metaverse Land Registry",
      description:
        "Developed a decentralized land ownership system for virtual worlds with spatial indexing, rental mechanisms, and governance rights.",
      image: "/metaverse-virtual-land-with-3d-visualization.jpg",
      category: "NFT & Gaming",
      metrics: [
        { icon: Globe, label: "Virtual Plots", value: "1M+" },
        { icon: DollarSign, label: "Land Value", value: "$200M+" },
        { icon: Users, label: "Landowners", value: "15K+" },
        { icon: TrendingUp, label: "Utilization Rate", value: "45%" },
      ],
      technologies: ["Solidity", "Three.js", "IPFS", "Ethereum", "Spatial Indexing"],
      links: { github: "#", live: "#" },
    },

    // Enterprise Projects
    {
      title: "Enterprise Payment System",
      description:
        "Built scalable smart contract-based payment infrastructure processing 100K+ monthly transactions for corporate clients with 99.9% uptime.",
      image: "/enterprise-payment-system-blockchain-dashboard.jpg",
      category: "Enterprise",
      metrics: [
        { icon: TrendingUp, label: "Monthly Transactions", value: "100K+" },
        { icon: Shield, label: "Uptime", value: "99.9%" },
        { icon: Users, label: "Corporate Clients", value: "15+" },
        { icon: DollarSign, label: "Data Sync Improvement", value: "40%" },
      ],
      technologies: ["Ethereum", "Hyperledger Fabric", "REST API", "GraphQL", "AWS"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Supply Chain Traceability",
      description:
        "Implemented end-to-end supply chain tracking for Fortune 500 companies using blockchain-based provenance and IoT integration.",
      image: "/supply-chain-tracking-with-blockchain-and-iot-sens.jpg",
      category: "Enterprise",
      metrics: [
        { icon: Globe, label: "Products Tracked", value: "10M+" },
        { icon: Users, label: "Supply Partners", value: "500+" },
        { icon: Shield, label: "Fraud Reduction", value: "85%" },
        { icon: TrendingUp, label: "Efficiency Gain", value: "30%" },
      ],
      technologies: ["Hyperledger Fabric", "IoT", "Node.js", "MongoDB", "Docker"],
      links: { github: "#", live: "#" },
    },
    {
      title: "Digital Identity & KYC Platform",
      description:
        "Created a privacy-preserving digital identity solution using zero-knowledge proofs for enterprise KYC/AML compliance across multiple jurisdictions.",
      image: "/digital-identity-verification-system-with-privacy-.jpg",
      category: "Enterprise",
      metrics: [
        { icon: Users, label: "Verified Identities", value: "1M+" },
        { icon: Shield, label: "Privacy Score", value: "A+" },
        { icon: Globe, label: "Jurisdictions", value: "25+" },
        { icon: Zap, label: "Verification Time", value: "30s" },
      ],
      technologies: ["zk-SNARKs", "Hyperledger Indy", "React", "PostgreSQL", "AWS"],
      links: { github: "#", live: "#" },
    },
  ]

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Showcasing impactful blockchain solutions across DeFi, Infrastructure, NFTs, and Enterprise
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "hover:bg-primary/10"
              }`}
            >
              {category}
              <Badge variant="secondary" className="ml-2 text-xs cursor-pointer">
                {category === "All" ? projects.length : projects.filter((p) => p.category === category).length}
              </Badge>
            </Button>
          ))}
        </div>

        <div className="space-y-12">
          {filteredProjects.map((project, index) => (
            <Card
              key={`${project.category}-${index}`}
              className="overflow-hidden transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/40 transition-all duration-300" />
                  <Badge className="absolute top-4 left-4 bg-primary/90 text-primary-foreground group-hover:bg-primary transition-colors duration-300">
                    {project.category}
                  </Badge>
                </div>

                <div className="p-8">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      {project.metrics.map((metric, i) => {
                        const IconComponent = metric.icon
                        return (
                          <div
                            key={i}
                            className="text-center p-3 bg-card rounded-lg border hover:bg-primary/5 hover:border-primary/30 hover:scale-105 transition-all duration-300 cursor-pointer"
                            onClick={() => handleMetricClick(metric, project.title)}
                          >
                            <IconComponent className="h-5 w-5 text-primary mx-auto mb-2" />
                            <div className="text-lg font-bold text-primary">{metric.value}</div>
                            <div className="text-xs text-muted-foreground">{metric.label}</div>
                          </div>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 cursor-pointer"
                          onClick={() => handleTechClick(tech)}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 cursor-pointer"
                        onClick={() => openGitHub(project.title)}
                      >
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
                        onClick={() => openLiveDemo(project.title)}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
