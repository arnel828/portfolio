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
      icon: '/img/WordPress Design & Development.png',
      title: "WordPress Design & Development",
      description: "Custom themes, plugins, builder-based design (Elementor, Divi, Oxygen), and full WordPress site builds."
    },
    {
      icon: '/img/Custom Web Development.png',
      title: "Custom Web Development (PHP / Laravel / CodeIgniter)",
      description: "Building secure, scalable, and fast web applications tailored to client needs."
    },
    {
      icon: '/img/AI-Powered Applications.png',
      title: "AI-Powered Applications",
      description: "Integrating AI into websites and apps using modern tools (React, Node, Supabase, Vite, etc.)."
    },
    {
      icon: '/img/Front-End Development.png',
      title: "Front-End Development",
      description: "Clean, responsive designs with HTML, CSS, Tailwind, Bootstrap, and JavaScript"
    },
    {
      icon: '/img/API Integration & Automation.png',
      title: "API Integration & Automation",
      description: "Connecting third-party apps, payment gateways, CRMs, and automations to streamline workflows."
    },
    {
      icon: '/img/Server & Domain Management.png',
      title: "Server & Domain Management",
      description: "Hosting setup, migration, domain configuration, SSL, DNS, and troubleshooting."
    },
    {
      icon: '/img/Site Maintenance & Support.png',
      title: "Site Maintenance & Support",
      description: "Regular updates, backups, bug fixing, and long-term technical support."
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
            Web Development Meets Innovation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I offer a wide range of web development services designed to meet your unique business needs—from custom websites and applications to AI-powered solutions that keep you ahead.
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
                    {/* <Icon className="w-6 h-6 text-primary" /> */}
                    <img src={Icon} alt={service.title} />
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
        {/* <div className="text-center mt-16 max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground">
            We help you streamline internal operations by automating manual workflows. 
            Boost efficiency across teams with smart automation and develop custom AI agents 
            that integrate seamlessly with your tools.
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default Services;