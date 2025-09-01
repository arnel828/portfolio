const Integrations = () => {
  // Create placeholder integration logos using SVG icons
  const integrations = [
    "Slack", "Google", "Microsoft", "Zapier", "Notion",
    "Salesforce", "HubSpot", "Stripe", "Discord", "Zoom",
    "Trello", "Asana", "Monday", "ClickUp", "Airtable"
  ];

  return (
    <section id="integrations" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            INTEGRATIONS
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Seamless Integrations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Interact with all your favorite software without unnecessary fuss
          </p>
          <p className="text-primary italic text-lg">
            "Our AI automation plugs into your stack to create a unified, intelligent workflow"
          </p>
        </div>

        {/* Integration Logos - Scrolling Animation */}
        <div className="relative overflow-hidden">
          <div className="flex animate-slide-in-right">
            {[...integrations, ...integrations].map((integration, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-6 w-24 h-24 card-gradient rounded-xl flex items-center justify-center group hover:scale-110 smooth-transition"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-xs">
                    {integration.slice(0, 2).toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;