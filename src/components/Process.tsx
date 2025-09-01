import { Search, Settings, Rocket } from "lucide-react";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Discover & Analyze",
      description: "We audit your existing workflows, tools, and customer data to uncover inefficiencies and automation opportunities. Every system is mapped for clarity.",
      icon: Search
    },
    {
      number: "02", 
      title: "Design & Build",
      description: "Our team designs custom AI solutions tailored to your specific needs and integrates them seamlessly with your existing tools and processes.",
      icon: Settings
    },
    {
      number: "03",
      title: "Deploy & Scale",
      description: "We launch your automation solutions and provide ongoing support to ensure optimal performance and continuous improvement as you scale.",
      icon: Rocket
    }
  ];

  return (
    <section id="process" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            PROCESS
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Simple & Smart Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to collaborate, create, and scale, all in one place.
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-20 last:mb-0 animate-fade-in ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                {/* Content */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                    <span className="text-6xl font-bold text-primary/30">
                      {step.number}
                    </span>
                    <h3 className="text-2xl font-bold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Visual Element */}
                <div className="flex-1 flex justify-center">
                  <div className="w-64 h-64 card-gradient rounded-2xl flex items-center justify-center group-hover:scale-105 smooth-transition">
                    <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center animate-pulse-glow">
                      <Icon className="w-16 h-16 text-primary" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center space-x-4 mt-16">
          {steps.map((_, index) => (
            <div
              key={index}
              className="text-xs font-semibold text-primary border border-primary/30 rounded-full px-3 py-1 bg-primary/10"
            >
              STEP {index + 1}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;