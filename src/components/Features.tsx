import { 
  Workflow, 
  Brain, 
  Bot, 
  TrendingUp, 
  BarChart3, 
  Zap 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Workflow,
      title: "Workflow Automation",
      description: "Automate complex business processes to boost speed, clarity, and efficiency."
    },
    {
      icon: Brain,
      title: "Custom AI Solutions",
      description: "Build tailored AI systems that align with your business goals and challenges."
    },
    {
      icon: Bot,
      title: "AI Assistant",
      description: "Deploy intelligent virtual agents to streamline tasks."
    },
    {
      icon: TrendingUp,
      title: "Sales & Marketing",
      description: "Leverage AI to optimize campaigns, track leads, and personalize outreach."
    },
    {
      icon: BarChart3,
      title: "Performance Tracking",
      description: "Track automation results in real time to improve and scale your workflows."
    },
    {
      icon: Zap,
      title: "Seamless Integrations",
      description: "Connect your tools and apps for smooth, unified AI-powered workflows."
    }
  ];

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            FEATURES
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            All Features in One Place
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to automate operations, boost productivity
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="card-gradient rounded-2xl p-8 text-center group hover:scale-105 smooth-transition animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6 group-hover:bg-primary/30 smooth-transition">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;