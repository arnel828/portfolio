import { 
  DollarSign, 
  Bell, 
  Users, 
  Share2, 
  Repeat, 
  Workflow, 
  Search, 
  Brain,
  Code2
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: DollarSign,
      title: "Cost Management",
      description: "Automate financial workflows and expense tracking"
    },
    {
      icon: Bell,
      title: "Payment Reminder",
      description: "Automated payment notifications and follow-ups"
    },
    {
      icon: Users,
      title: "Employee Tracking",
      description: "Smart workforce management and productivity monitoring"
    },
    {
      icon: Share2,
      title: "Social Media Post",
      description: "Automated content scheduling and social media management"
    },
    {
      icon: Repeat,
      title: "Automate Repetitive Tasks",
      description: "Streamline internal operations by automating manual workflows"
    },
    {
      icon: Workflow,
      title: "Automated Workflows",
      description: "Build intelligent workflows that automate multi-step processes across tools and platforms"
    },
    {
      icon: Search,
      title: "Research",
      description: "AI-powered research capabilities for Software & App Industry, UX & UI Design Industry"
    },
    {
      icon: Brain,
      title: "Real-Time Intelligence",
      description: "Make smarter decisions with live data insights and real-time analytics"
    },
    {
      icon: Code2,
      title: "Custom AI Agent Development",
      description: "Develop custom AI agents that integrate seamlessly with your tools"
    }
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            SERVICES
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Smarter Services, Built with AI
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to automate operations, boost productivity
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="card-gradient rounded-xl p-6 group hover:scale-105 smooth-transition cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 smooth-transition">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary smooth-transition">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Description */}
        <div className="text-center mt-16 max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground">
            We help you streamline internal operations by automating manual workflows. 
            Boost efficiency across teams with smart automation and develop custom AI agents 
            that integrate seamlessly with your tools.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;