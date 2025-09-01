import { Check, X } from "lucide-react";

const Comparison = () => {
  const features = [
    {
      feature: "Setup Speed",
      us: "Fast setup with ready AI workflows",
      others: "Slower execution and manual setup"
    },
    {
      feature: "Scalability", 
      us: "Built to grow and adapt with you",
      others: "Requires manual updates as you scale"
    },
    {
      feature: "Analytics",
      us: "Real-time, AI-powered analytics", 
      others: "Limited or delayed reporting"
    },
    {
      feature: "Cost Efficiency",
      us: "Automates tasks, reducing overhead",
      others: "Higher labor costs, less automation"
    },
    {
      feature: "Support",
      us: "Expert support + AI guidance",
      others: "Generic support or none at all"
    }
  ];

  return (
    <section id="comparison" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            COMPARISON
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Choose Us Over Others
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how we compare against others in performance, growth
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto">
          <div className="card-gradient rounded-2xl overflow-hidden">
            {/* Header Row */}
            <div className="grid grid-cols-3 gap-4 p-6 border-b border-border">
              <div></div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/20 mb-2">
                  <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
                <h3 className="text-lg font-semibold text-foreground">Landio</h3>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted mb-2">
                  <X className="w-6 h-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-muted-foreground">Others</h3>
              </div>
            </div>

            {/* Feature Rows */}
            {features.map((feature, index) => (
              <div
                key={index}
                className={`grid grid-cols-3 gap-4 p-6 ${
                  index !== features.length - 1 ? 'border-b border-border' : ''
                } animate-fade-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="font-medium text-foreground">
                  {feature.feature}
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      {feature.us}
                    </span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <X className="w-5 h-5 text-destructive flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      {feature.others}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;