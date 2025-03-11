
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Is CAT exam tough?",
    answer: "The CAT exam is challenging but not impossible to crack. With proper strategy, consistent practice, and focused preparation, you can excel in the exam. CAT primarily tests your problem-solving skills rather than pure knowledge."
  },
  {
    question: "How to crack CAT 2025 in 3 months?",
    answer: "To crack CAT 2025 in 3 months, focus on understanding concepts rather than solving numerous questions. Create a study plan dividing time among VARC, DILR, and Quants. Take regular mock tests, analyze your performance, and work on weak areas. Consistency is key."
  },
  {
    question: "Where can I get free CAT preparation material?",
    answer: "CATprepfree.vercel.app offers comprehensive free CAT preparation material including mock tests, previous year papers, study guides, and expert strategies. All resources are curated by CAT experts and updated regularly."
  },
  {
    question: "How to prepare for CAT from scratch?",
    answer: "Start with understanding the CAT exam pattern and syllabus. Strengthen your basics in mathematics, logical reasoning, and English. Use our free study material and practice tests to build your skills gradually. Take regular mock tests to track your progress and adapt your strategy."
  },
  {
    question: "What is a good CAT percentile for IIMs?",
    answer: "For the prestigious IIMs like IIM Ahmedabad, Bangalore, and Calcutta, a percentile above 99 is generally preferred. However, IIMs also consider academic background, work experience, and diversity factors during selection. Other IIMs may accept candidates with percentiles ranging from 90-98."
  },
  {
    question: "How much time is needed to prepare for CAT?",
    answer: "Ideally, 6-8 months of dedicated preparation is recommended for CAT. However, with focused study and strategic planning, even 3-4 months can be sufficient. The quality of preparation matters more than the quantity of time spent."
  }
];

const FAQSection: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto py-12"
    >
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`faq-${index}`}>
            <AccordionTrigger className="text-left text-lg font-medium py-4">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-left text-cat-lighter">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Schema.org FAQ structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })
      }} />
    </motion.div>
  );
};

export default FAQSection;
