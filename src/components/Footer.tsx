import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Main CTA Section */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium mb-4 italic">
            Reach out anytime
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to Automate Smarter?{" "}
            <span className="block">Let's Build Together</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Schedule a Call and Begin Automating
          </p>
          
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold glow-effect smooth-transition group mb-8"
          >
            Book A Free Call
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 smooth-transition" />
          </Button>
        </div>

        {/* Contact Information */}
        <div className="text-center mb-12">
          <a 
            href="mailto:landio@support.com" 
            className="text-muted-foreground hover:text-primary smooth-transition text-lg"
          >
            landio@support.com
          </a>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 border-t border-border">
          <a 
            href="#" 
            className="text-sm text-muted-foreground hover:text-primary smooth-transition"
          >
            Edit Landio
          </a>
          <span className="hidden sm:block text-muted-foreground">•</span>
          <a 
            href="https://framer.com" 
            className="text-sm text-muted-foreground hover:text-primary smooth-transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Create a free website with Framer, the website builder loved by startups, designers and agencies.
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;