// Services Component
// Generated: 2025-08-27T08:12:26.134Z
// Template: services-c002
// Context: Homepage
// Position: pages.0.sections.1

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Settings,
  Database,
  TrendingUp,
  Shield,
  Rocket,
  Users,
  BarChart3,
  Cpu
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "sap-implementation",
      title: "SAP S/4HANA Implementation",
      description: "Complete SAP S/4HANA deployment with minimal business disruption",
      longDescription: "Our comprehensive SAP S/4HANA implementation service transforms your legacy systems into a modern, intelligent ERP platform. We ensure seamless migration with proven methodologies and industry best practices.",
      icon: Database,
      benefits: [
        "Greenfield and brownfield implementations",
        "Data migration and system integration",
        "Custom module configuration",
        "Go-live support and stabilization"
      ],
      pricing: "Starting at $150,000",
      timeline: "6-18 months typical engagement",
      featured: true,
      badge: "Most Popular"
    },
    {
      id: "business-transformation",
      title: "Business Process Optimization",
      description: "Streamline operations and maximize SAP ERP efficiency",
      longDescription: "We analyze your current business processes and redesign them to leverage SAP's full potential. Our optimization services reduce operational costs while improving productivity and compliance.",
      icon: TrendingUp,
      benefits: [
        "Process mapping and gap analysis",
        "Workflow automation design",
        "KPI development and monitoring",
        "Change management support"
      ],
      pricing: "Project-based pricing",
      timeline: "3-6 months per project"
    },
    {
      id: "sap-consulting",
      title: "SAP Strategy Consulting",
      description: "Strategic roadmap for digital transformation success",
      longDescription: "Our SAP strategy consulting helps enterprises develop comprehensive digital transformation roadmaps. We align technology investments with business objectives to ensure maximum ROI.",
      icon: BarChart3,
      benefits: [
        "Digital transformation roadmap",
        "Technology architecture planning",
        "ROI analysis and business case",
        "Vendor selection and evaluation"
      ],
      pricing: "Starting at $25,000/engagement",
      timeline: "4-8 weeks"
    },
    {
      id: "managed-services",
      title: "SAP Managed Services & Support",
      description: "24/7 enterprise support and system optimization",
      longDescription: "Keep your SAP systems running at peak performance with our comprehensive managed services. We provide proactive monitoring, maintenance, and continuous improvement to maximize your ERP investment.",
      icon: Shield,
      benefits: [
        "24/7 system monitoring and support",
        "Performance optimization",
        "Security updates and compliance",
        "User training and documentation"
      ],
      pricing: "Custom SLA-based pricing",
      timeline: "Ongoing service agreements",
      badge: "Enterprise Ready"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            SAP ERP Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Enterprise Solutions for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Business Transformation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive SAP ERP services designed to optimize your enterprise resource planning and accelerate digital transformation
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Investment:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className="group/btn"
                        >
                          Request Proposal
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Ready to Transform Your Enterprise?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let EnterpriseSync Solutions design a custom SAP ERP strategy that aligns with your business objectives and drives measurable results.
          </p>
          <Button size="lg">
            Schedule Strategic Assessment
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}