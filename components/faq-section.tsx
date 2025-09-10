"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguage } from "@/components/language-provider"

const faqs = [
  {
    question: "KrishiMitra कैसे काम करता है?",
    answer: "KrishiMitra AI तकनीक का उपयोग करके आपकी मिट्टी, मौसम और स्थान के आधार पर सबसे अच्छी फसल की सिफारिश करता है।",
  },
  {
    question: "क्या यह ऐप मुफ्त है?",
    answer: "हां, KrishiMitra का बेसिक वर्जन बिल्कुल मुफ्त है। प्रीमियम फीचर्स के लिए मासिक सब्सक्रिप्शन उपलब्ध है।",
  },
  {
    question: "क्या मैं बिना इंटरनेट के इसका उपयोग कर सकता हूं?",
    answer: "कुछ बेसिक फीचर्स ऑफलाइन उपलब्ध हैं, लेकिन AI सिफारिशों के लिए इंटरनेट कनेक्शन जरूरी है।",
  },
  {
    question: "यह कितनी सटीक है?",
    answer: "हमारी AI तकनीक 90% से अधिक सटीकता के साथ फसल की सिफारिश करती है, जो हजारों सफल किसानों के डेटा पर आधारित है।",
  },
]

export function FAQSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">{t("faq")}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border/50 rounded-lg px-6"
              >
                <AccordionTrigger className="text-left text-card-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
