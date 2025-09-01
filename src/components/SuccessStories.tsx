import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const SuccessStories = () => {
  const stories = [
    {
      name: "Max's SaaS Revolution",
      description: "Max, the founder of CloudFlow, implemented AI automation in their processes. This move slashed operational costs by 50% and boosted team productivity by 75%, empowering the company to accelerate growth and expand faster.",
      image: testimonial1,
      stats: [
        { number: "50", label: "% increase in ROI" },
        { number: "75", label: "% boost in revenue" }
      ]
    },
    {
      name: "Emily's E-commerce Success", 
      description: "Emily, the CEO of BloomTech, transformed their marketing efforts using AI-powered tools. This shift resulted in a 60% increase in ROI and a 45% improvement in customer personalization, leading to a surge in brand loyalty",
      image: testimonial2,
      stats: [
        { number: "60", label: "% growth in sales" },
        { number: "45", label: "% rise in engagement" }
      ]
    },
    {
      name: "Sophia's Retail Breakthrough",
      description: "Sophia, the marketing lead at Trendify, used AI-driven analytics to dive deep into customer behavior. The insights led to a 40% increase in engagement and a 30% rise in repeat purchases, creating long-term customer relationships.",
      image: testimonial3,
      stats: [
        { number: "40", label: "% gain in retention" },
        { number: "30", label: "% surge in profits" }
      ]
    }
  ];

  return (
    <section id="success-stories" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            OUR CLIENTS
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Success Stories to Inspire
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover how businesses and creators achieve results
          </p>
        </div>

        {/* Success Stories */}
        <div className="max-w-6xl mx-auto space-y-20">
          {stories.map((story, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-12 animate-fade-in ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {story.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                  {story.description}
                </p>
                
                {/* Stats */}
                <div className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start">
                  {story.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2">
                        {stat.number}
                        <span className="text-2xl">%</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="flex-1 flex justify-center">
                <div className="w-80 h-80 rounded-2xl overflow-hidden card-gradient p-4">
                  <img 
                    src={story.image} 
                    alt={story.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Quote */}
        <div className="text-center mt-20 max-w-3xl mx-auto">
          <blockquote className="text-xl italic text-muted-foreground">
            "They took the time to understand our challenges, identified our target audience, 
            and made our brand shine. Their solutions were very effective!"
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;