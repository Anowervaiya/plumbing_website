"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "Do you offer emergency services?",
      answer:
        "Yes! We're available 24/7 for emergency plumbing issues. Just give us a call and we'll be there fast! 🚨",
    },
    {
      question: "How quickly can you respond to an emergency?",
      answer:
        "We typically arrive within 60 minutes for emergency calls in our service area. We know plumbing emergencies can't wait! ⏰",
    },
    {
      question: "Do you provide free estimates?",
      answer:
        "We provide free, no-obligation estimates for all non-emergency work. We believe in upfront, honest pricing. 💰",
    },
    {
      question: "Are you licensed and insured?",
      answer:
        "Yes! We're fully licensed, bonded, and insured. Your home and peace of mind are protected when you work with us. ✓",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, all major credit cards, checks, and even offer financing options for larger projects. 💳",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF8DC] to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[#FF6B6B] text-white px-6 py-2 rounded-full mb-4 transform rotate-2 shadow-lg">
            <span className="font-bold">❓ FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#333] mb-4 text-balance">
            Got Questions? We've Got Answers!
          </h2>
          <p className="text-xl text-[#555] max-w-2xl mx-auto text-pretty">
            Here are answers to some of our most common questions!
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl border-4 border-[#87CEEB] shadow-xl p-8">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b-4 border-dashed border-[#87CEEB] pb-4"
                >
                  <AccordionTrigger className="text-left text-lg font-bold text-[#333] hover:text-[#87CEEB] text-balance">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">❓</span>
                      <span>{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#555] pt-3 pl-11 leading-relaxed text-pretty">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg text-[#555] mb-4">Still have questions? We're here to help!</p>
            <button className="bg-[#FFA500] hover:bg-[#FF6B6B] text-white font-bold px-8 py-4 rounded-full shadow-lg hover-wiggle text-lg">
              Contact Us Now! 📞
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
