const Integrations = () => {
  // Create placeholder integration logos using SVG icons
  const integrations = [
    "img/tools/api.png",
    "img/tools/artificial-intelligence-ai-processor-chip-icon-symbol-for-graphic-design-logo-website-social-media-mobile-app-ui-illustration-vector.jpg",
    "img/tools/bootstrap.png",
    "img/tools/ChatGPT.webp",
    "img/tools/Claude.png",
    "img/tools/codeigniter.png",
    "img/tools/css-3_732190.png",
    "img/tools/docker.png",
    "img/tools/drupal.png",
    "img/tools/foundation.png",
    "img/tools/ghl.jpg",
    "img/tools/Gemini.png",
    "img/tools/Git.png",
    "img/tools/hosting.jpg",
    "img/tools/html-5_732212.png",
    "img/tools/images (1).png",
    "img/tools/images.png",
    "img/tools/jo174jood131-joomla-logo-joomla-logo-transparent-png-stickpng.png",
    "img/tools/joomla.png",
    "img/tools/js.png",
    "img/tools/laravel.png",
    "img/tools/lovabledev.jpg",
    "img/tools/magento.png",
    "img/tools/mysql.png",
    "img/tools/n8n.png",
    "img/tools/nodejs.png",
    "img/tools/php.png",
    "img/tools/react.png",
    "img/tools/runcloud.png",
    "img/tools/social.png",
    "img/tools/supabase.jpg",
    "img/tools/tailwindcss.png",
    "img/tools/VibeCoding.jpg",
    "img/tools/vite.svg",
    "img/tools/vuew.png",
    "img/tools/wordpress_14063231.png",
    "img/tools/wordpress-logo.png",
    "img/tools/wordpress-plugin.png"
  ];

  return (
    <section id="technology" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            What I Work With
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            My Development Stack
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            I work with a powerful mix of proven and modern technologies—spanning frontend, backend, CMS platforms, AI tools, and server management—to deliver secure, scalable, and innovative solutions.
          </p>
          <p className="text-primary italic text-lg">
            "Let’s build something with the right tools for your vision."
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
                    {/* {integration.slice(0, 2).toUpperCase()} */}
                    <img src={integration} alt={integration} />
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