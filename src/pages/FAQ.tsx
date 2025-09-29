import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openQuestions, setOpenQuestions] = useState<number[]>([]);

  const toggleQuestion = (index: number) => {
    setOpenQuestions(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqData = [
    {
      question: "Do you offer monthly monitoring?",
      answer: "No—our focus is physical prevention. We can install DIY smart devices if you want alerts without contracts, but our specialty is hardening your home so break-ins are prevented, not just detected."
    },
    {
      question: "How long does installation take?",
      answer: "Most jobs are 2–6 hours depending on the package. Our Essential package can often be completed in 2-3 hours, while our comprehensive Fortress package may take a full day. We'll give you an accurate time estimate during your free assessment."
    },
    {
      question: "Are you insured?",
      answer: "Yes—we carry full WSIB coverage and liability insurance. All our technicians are licensed and insured, and we're fully covered for any work performed on your property."
    },
    {
      question: "Do you install in condos?",
      answer: "Case-by-case—contact us for a consultation. Condo installations depend on building rules, ownership of entry doors, and accessibility. We can often work with condo boards to find acceptable solutions."
    },
    {
      question: "Do I need permits for bollards?",
      answer: "On private property, usually no. However, if the bollards are installed near municipal frontage or affect city property, permits may be required. We'll help you determine permit requirements during the assessment."
    },
    {
      question: "What's included in the free safety check?",
      answer: "Our 20-point safety assessment covers all potential entry points: doors, windows, sliding doors, basement access, lighting, landscaping sight lines, and exterior deterrents. We provide a written report with prioritized recommendations."
    },
    {
      question: "Can I install these products myself?",
      answer: "While some products are DIY-friendly, proper installation is crucial for effectiveness. Our door reinforcement kits, for example, require precise measurements and structural knowledge. Professional installation ensures everything works as designed and maintains your warranty."
    },
    {
      question: "Do your products work in Canadian winters?",
      answer: "Absolutely. All our products are selected specifically for Canadian weather conditions. Our motion lights, cameras, and other electronic components are rated for extreme temperatures, and our physical deterrents are designed to withstand freeze-thaw cycles."
    },
    {
      question: "What if someone breaks in despite the security measures?",
      answer: "While no security system is 100% foolproof, our layered approach makes break-ins extremely difficult and unlikely. If someone does manage to overcome multiple physical barriers, they've likely made enough noise to alert neighbors or trigger any smart devices you've chosen to add."
    },
    {
      question: "How do I maintain the security products?",
      answer: "Most of our physical security products require minimal maintenance. We provide maintenance guidelines with every installation, and many items like door reinforcement kits require no ongoing maintenance. Smart devices may need battery changes or software updates, which we can help coordinate."
    },
    {
      question: "Do you offer warranties?",
      answer: "Yes, we provide warranties on both products and installation workmanship. Warranty terms vary by product—typically 1-5 years for physical components and standard manufacturer warranties for smart devices. We'll explain all warranty coverage during your consultation."
    },
    {
      question: "Can I add more security later?",
      answer: "Definitely! Many customers start with our Essential or Home Shield package and add components over time. We design all installations to be expandable, and existing customers receive priority scheduling for additional work."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-ethnocentric text-[#678FBB] mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Get answers to common questions about HavenGuard's physical security solutions, installation process, and service coverage.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-[#556478] pr-4">
                    {faq.question}
                  </h3>
                  {openQuestions.includes(index) ? (
                    <ChevronUp className="h-5 w-5 text-[#678FBB] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-[#678FBB] flex-shrink-0" />
                  )}
                </button>
                
                {openQuestions.includes(index) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-16 bg-[#678FBB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-ethnocentric mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Our security experts are here to help. Get personalized answers during your free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+14165550123"
              className="bg-[#F3B21A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#E5A519] transition-colors"
            >
              Call (416) 555-0123
            </a>
            <a
              href="/contact"
              className="bg-white text-[#678FBB] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Free Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-600">
            <div>
              <h4 className="font-semibold text-[#556478] mb-2">Response Time</h4>
              <p>We respond to all inquiries within 1 business day</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#556478] mb-2">Service Area</h4>
              <p>GTA and surrounding Ontario communities</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#556478] mb-2">Free Assessment</h4>
              <p>No obligation 20-point security evaluation</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;