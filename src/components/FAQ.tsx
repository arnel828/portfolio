import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What types of processes can you automate?",
      answer: "We specialize in automating repetitive workflows across operations, marketing, sales, and customer support using AI and custom logic."
    },
    {
      question: "Do I need technical knowledge to use your service?",
      answer: "Not at all. Our team handles the setup, integration, and optimization. You just focus on your goals — we'll automate the rest."
    },
    {
      question: "Can you integrate with our existing tools?",
      answer: "Yes! We support integrations with CRMs, project management tools, communication apps, and more — tailored to your stack."
    },
    {
      question: "How long does implementation take?",
      answer: "Most clients see their first automation live within 1–2 weeks, depending on complexity and the number of workflows."
    },
    {
      question: "Is your AI secure and compliant?",
      answer: "Absolutely. We use enterprise-grade security practices and ensure compliance with major data privacy standards like GDPR."
    }
  ];

  return (
    <section id="faq" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            FAQ'S
          </h3>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find quick answers to the most common support questions
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card-gradient rounded-xl overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-secondary/50 smooth-transition"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-lg font-semibold text-foreground pr-4">
                  {faq.question}
                </h3>
                <ChevronDown 
                  className={`w-5 h-5 text-primary flex-shrink-0 smooth-transition ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6 animate-fade-in">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <div className="text-center mt-16">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Still Have Questions?
          </h3>
          <p className="text-muted-foreground mb-6">
            Still have questions? Feel free to get in touch with us today!
          </p>
          <Button 
            variant="outline" 
            className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground smooth-transition"
          >
            Ask A Question
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;