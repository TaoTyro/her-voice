"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Phone, Heart, AlertTriangle } from "lucide-react"

const resources = [
  {
    name: "Malawi Police - Emergency",
    phone: "999 or +265 1 77 2222",
    description: "24/7 emergency response and police assistance",
    icon: AlertTriangle,
  },
  {
    name: "Malawi Police - Gender Based Violence Unit",
    phone: "+265 1 771 511",
    description: "Specialized unit for gender-based violence cases and support",
    icon: Heart,
  },
  {
    name: "Centre for Human Rights and Rehabilitation (CHRR)",
    phone: "+265 1 823 009",
    description: "Legal support and human rights advocacy for women and vulnerable persons",
    icon: Phone,
  },
  {
    name: "Lilongwe Central Hospital - Emergency",
    phone: "+265 1 751 444",
    description: "Medical emergency and trauma care services",
    icon: AlertTriangle,
  },
  {
    name: "Blantyre Adventist Hospital - Emergency",
    phone: "+265 1 671 122",
    description: "Medical services and emergency support",
    icon: AlertTriangle,
  },
  {
    name: "Women's Action Group (WAG)",
    phone: "+265 1 644 844",
    description: "Support for gender-based violence survivors and advocacy",
    icon: Heart,
  },
  {
    name: "Girls Empowerment Network (GLEN)",
    phone: "+265 1 673 888",
    description: "Support for young women and girls in crisis",
    icon: Heart,
  },
  {
    name: "Malawi National Police - Victim Support Unit",
    phone: "+265 1 77 4567",
    description: "Victim counseling and support services",
    icon: Phone,
  },
]

const safetyTips = [
  "Trust your instincts - if something feels wrong, it probably is",
  "Share your location with trusted contacts when going out",
  "Have a code word with friends/family to signal you need help",
  "Keep your phone charged and accessible",
  "Document incidents with photos, texts, and notes",
  "Know Malawi emergency services: Police (999), Hospital (1194), Gender Unit (+265 1 771 511)",
]

export function SafetyResources({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Safety Resources</h2>
          <p className="text-sm text-muted-foreground">Support services and safety information</p>
        </div>
      </div>

      {/* Emergency Hotlines */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">Emergency Hotlines & Services</h3>
        {resources.map((resource) => {
          const Icon = resource.icon
          return (
            <Card key={resource.name} className="border-primary/20">
              <CardContent className="flex items-start gap-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground text-balance">{resource.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2 text-balance">{resource.description}</p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                    <a href={`tel:${resource.phone.replace(/\D/g, "")}`}>
                      <Phone className="mr-2 h-3 w-3" />
                      {resource.phone}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Safety Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Safety Tips</CardTitle>
          <CardDescription>Important reminders to help keep you safe</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {safetyTips.map((tip, index) => (
              <li key={index} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                  {index + 1}
                </span>
                <span className="text-sm text-foreground text-balance">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Additional Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
          <CardDescription>Learn more about safety and support</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" className="w-full justify-between bg-transparent" asChild>
            <a
              href="https://www.womenshealth.gov/violence-against-women/get-help-now/safety-planning"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Safety Planning Guide</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" className="w-full justify-between bg-transparent" asChild>
            <a href="https://www.legal-aid.org.mw/legal-rights-protection" target="_blank" rel="noopener noreferrer">
              <span>Legal Rights & Protection in Malawi</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" className="w-full justify-between bg-transparent" asChild>
            <a href="https://www.melisa.org.mw/services" target="_blank" rel="noopener noreferrer">
              <span>Local Support Services in Malawi</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" className="w-full justify-between bg-transparent" asChild>
            <a href="https://www.mindhealth.org.mw/counseling-services" target="_blank" rel="noopener noreferrer">
              <span>Counseling & Mental Health Support</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
