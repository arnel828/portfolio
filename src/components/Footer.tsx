import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ContactModal } from "@/components/ui/ContactModal";

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <footer id="contact" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Main CTA Section */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium mb-4 italic">
            Reach out anytime
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to Innovate Smarter?{" "}
            <span className="block">Let’s Create.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Excited to hear from you and discuss how I can help.
          </p>
          
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold glow-effect smooth-transition group mb-8"
            onClick={openModal}
          >
            Send Your Idea
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 smooth-transition" />
          </Button>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 border-t border-border">
          <span className="text-sm text-muted-foreground">Let’s create something remarkable together.</span>
        </div>
      </div>
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </footer>
  );
};

export default Footer;