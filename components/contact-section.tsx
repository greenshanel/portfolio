"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, Calendar, Github, Linkedin, Send } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const copyEmail = () => {
    navigator.clipboard.writeText("greenshanel49@gmail.com")
    alert("Email copied to clipboard!")
  }

  const openMaps = () => {
    window.open("https://maps.google.com/?q=Nagoya,Japan", "_blank")
  }

  const openCalendar = () => {
    window.open("https://calendly.com", "_blank")
  }

  const openGitHub = () => {
    window.open("https://github.com", "_blank")
  }

  const openLinkedIn = () => {
    window.open("https://linkedin.com", "_blank")
  }

  const handleServiceClick = (service: string) => {
    const element = document.getElementById("message")
    if (element) {
      setFormData((prev) => ({
        ...prev,
        subject: `${service} Consultation`,
        message: `Hi, I'm interested in learning more about your ${service} services.`,
      }))
      element.focus()
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Let's Build Together</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Ready to discuss your next blockchain project or explore collaboration opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 group-hover:text-primary transition-colors duration-300">
                  <Mail className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                  Contact Information
                </CardTitle>
                <CardDescription className="group-hover:text-foreground transition-colors duration-300">
                  Get in touch for blockchain consulting, development, or collaboration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className="flex items-center gap-3 hover:bg-primary/5 p-2 rounded-md hover:translate-x-2 transition-all duration-300 cursor-pointer"
                  onClick={copyEmail}
                >
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>greenshanel49@gmail.com</span>
                </div>
                <div
                  className="flex items-center gap-3 hover:bg-primary/5 p-2 rounded-md hover:translate-x-2 transition-all duration-300 cursor-pointer"
                  onClick={openMaps}
                >
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Nagoya, Japan (Remote Available)</span>
                </div>
                <div
                  className="flex items-center gap-3 hover:bg-primary/5 p-2 rounded-md hover:translate-x-2 transition-all duration-300 cursor-pointer"
                  onClick={openCalendar}
                >
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Available for new projects</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
              <CardHeader>
                <CardTitle className="group-hover:text-primary transition-colors duration-300">
                  Areas of Expertise
                </CardTitle>
                <CardDescription className="group-hover:text-foreground transition-colors duration-300">
                  Specialized services I can help you with
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "DeFi Protocol Development",
                    "Smart Contract Auditing",
                    "Cross-Chain Solutions",
                    "NFT Platforms",
                    "Enterprise Blockchain",
                    "Security Consulting",
                    "Gas Optimization",
                    "Team Leadership",
                  ].map((service) => (
                    <Badge
                      key={service}
                      variant="secondary"
                      className="text-xs hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 cursor-pointer"
                      onClick={() => handleServiceClick(service)}
                    >
                      {service}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                size="lg"
                className="flex-1 bg-transparent hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-lg transition-all duration-300"
                onClick={openGitHub}
              >
                <Github className="h-5 w-5 mr-2" />
                GitHub
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex-1 bg-transparent hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-lg transition-all duration-300"
                onClick={openLinkedIn}
              >
                <Linkedin className="h-5 w-5 mr-2" />
                LinkedIn
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors duration-300">Send a Message</CardTitle>
              <CardDescription className="group-hover:text-foreground transition-colors duration-300">
                I'll get back to you within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="hover:border-primary/50 hover:scale-105 transition-all duration-300 focus:scale-105"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="hover:border-primary/50 hover:scale-105 transition-all duration-300 focus:scale-105"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project discussion, consultation, etc."
                    className="hover:border-primary/50 hover:scale-105 transition-all duration-300 focus:scale-105"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or how I can help..."
                    rows={6}
                    className="hover:border-primary/50 hover:scale-105 transition-all duration-300 focus:scale-105"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full hover:scale-105 hover:shadow-xl transition-all duration-300"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
