// Features Component
// Generated: 2025-08-27T08:12:26.134Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Settings, 
  Shield, 
  BarChart3, 
  Users, 
  Zap, 
  Database,
  TrendingUp,
  Headphones,
  CheckCircle
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Settings,
      title: "SAP ERP Implementation",
      description: "Complete end-to-end SAP implementation with proven methodologies and best practices for seamless business transformation.",
      badge: "Core Service"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Robust security frameworks and compliance management to protect your critical business data and processes.",
      badge: "Security"
    },
    {
      icon: BarChart3,
      title: "Business Intelligence",
      description: "Advanced analytics and reporting solutions to transform your data into actionable business insights.",
      badge: "Analytics"
    },
    {
      icon: Users,
      title: "Change Management",
      description: "Comprehensive training and support programs to ensure smooth user adoption and organizational transformation.",
      badge: "Training"
    },
    {
      icon: Zap,
      title: "Process Optimization",
      description: "Streamline operations and eliminate inefficiencies with our proven business process reengineering expertise.",
      badge: "Optimization"
    },
    {
      icon: Database,
      title: "Data Migration",
      description: "Secure and accurate data migration services ensuring zero data loss during your ERP transition.",
      badge: "Migration"
    },
    {
      icon: TrendingUp,
      title: "Performance Tuning",
      description: "Continuous system optimization and performance monitoring to maximize your SAP investment ROI.",
      badge: "Performance"
    },
    {
      icon: Headphones,
      title: "24/7 Expert Support",
      description: "Round-the-clock technical support from certified SAP consultants to keep your systems running smoothly.",
      badge: "Support"
    },
    {
      icon: CheckCircle,
      title: "Compliance Assurance",
      description: "Ensure regulatory compliance across all business processes with our comprehensive audit and governance solutions.",
      badge: "Compliance"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Complete SAP Solutions for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Enterprise Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive SAP ERP consulting services designed to transform your business operations 
            and drive sustainable growth across your entire organization.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your enterprise operations?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Schedule Consultation
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Download Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}