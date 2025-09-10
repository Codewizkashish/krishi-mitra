"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/components/language-provider"
import { Upload, FileText, Brain, Sprout, BookOpen } from "lucide-react"

const steps = [
  { icon: Upload, titleKey: "step1" },
  { icon: FileText, titleKey: "step2" },
  { icon: Brain, titleKey: "step3" },
  { icon: Sprout, titleKey: "step4" },
  { icon: BookOpen, titleKey: "step5" },
]

export function HowItWorksSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">{t("howItWorks")}</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-4">
            {steps.map((step, index) => (
              <div key={step.titleKey} className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4 shadow-lg">
                    <step.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
                    {index + 1}
                  </div>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  className="font-semibold text-lg text-foreground"
                >
                  {t(step.titleKey)}
                </motion.h3>

                {/* Arrow between steps (except last) */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    className="hidden lg:block absolute top-10 left-full w-16 h-0.5 bg-primary/30"
                    style={{ transform: "translateX(50%)" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
