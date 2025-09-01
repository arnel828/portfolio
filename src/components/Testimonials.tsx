import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Daniel Kim",
      title: "Operations Lead at Flowbyte",
      image: testimonial1,
      quote: "Truly impressive. The AI assistant is fast, accurate, and blends into our daily ops without friction."
    },
    {
      name: "Priya Mehra", 
      title: "CTO at Brightstack Labs",
      image: testimonial2,
      quote: "Game-changer. Automation flows run flawlessly. Our team now focuses only on what really matters."
    },
    {
      name: "Elena Rodriguez",
      title: "Product Manager at Nexora", 
      image: testimonial3,
      quote: "Smooth setup. Their system replaced three tools. We saw improvements in just the first week."
    },
    {
      name: "Marcus Thompson",
      title: "Marketing Director at OrbitShift",
      image: testimonial1,
      quote: "Surprisingly simple. The AI adapts quickly. Our campaigns are now running 2x more efficiently."
    },
    {
      name: "Sarah Wong",
      title: "Analytics Manager at Corelink",
      image: testimonial2, 
      quote: "Huge time-saver. Data is better organized. The insights we get now are actionable and fast."
    },
    {
      name: "Ravi Shah",
      title: "COO at PixelNest Solutions",
      image: testimonial3,
      quote: "Very intuitive. No fluff, just performance. Our internal processes finally feel under control."
    }
  ];

  return (
    <section id="reviews" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            REVIEWS
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Trusted by Visionaries
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from real users who achieved success with our automation
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-gradient rounded-2xl p-8 text-center group hover:scale-105 smooth-transition animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Profile Image */}
              <div className="w-16 h-16 rounded-full mx-auto mb-4 overflow-hidden">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name and Title */}
              <h4 className="text-lg font-semibold text-foreground mb-1">
                {testimonial.name}
              </h4>
              <p className="text-sm text-primary mb-4">
                {testimonial.title}
              </p>

              {/* Quote */}
              <p className="text-muted-foreground leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;