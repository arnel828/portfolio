import React from "react";
import avatar from "@/assets/testimonial-3.jpg";
import { Badge } from "./ui/badge";

const QuoteSection = () => {
  return (
    <section className="relative py-24" id="about">
      {/* subtle top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-border/40" />

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <Badge className="inline-flex items-center px-3 py-1 mb-8 uppercase text-white">Your Digital Vision, Brought to Life</Badge>

        <blockquote className="text-3xl md:text-5xl leading-tight font-medium text-muted-foreground max-w-3xl mx-auto mb-6">
          Helping businesses <span className="italic text-foreground">grow</span> through <span className="italic text-foreground">innovative digital solutions.</span>
        </blockquote>

        <h2 className="text-2xl md:text-3xl font-light text-foreground mb-6">
  I specialize in building websites and applications that merge traditional development with modern AI technology. Skilled in WordPress, PHP frameworks, and front-end stacks, I deliver digital solutions that are clean, functional, and scalable. My approach is client-centered, ensuring every project adds real value and supports growth.
</h2>

        <div className="mt-8 flex items-center justify-center space-x-4">
          <img src={'/public/img/profile-crop.png'} alt="Co-founder" className="w-40 h-40 rounded-full ring-2 ring-background/40" />
          <div className="text-left">
            <div className="text-base font-semibold text-foreground">ArnelM <br />Web Developer | WordPress & AI Solutions</div>
          </div>
        </div>
      </div>

      {/* radial vignette */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[680px] h-[360px] rounded-full bg-gradient-to-b from-black/0 via-black/30 to-black/80 opacity-70 blur-3xl -translate-y-8"></div>
      </div>

      {/* subtle bottom border */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-border/40" />
    </section>
  );
};

export default QuoteSection;
