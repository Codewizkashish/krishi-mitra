"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import Link from "next/link"

export function GetRecommendationSection() {
  const { t } = useLanguage()

  return (
    <section id="get-recommendation" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            {t("getRecommendation")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("getRecommendationDesc")}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="border-border/50 shadow-lg">
            <CardContent className="text-center p-8">
              <h3 className="text-2xl font-semibold text-card-foreground mb-4">{t("getRecommendationTitle")}</h3>
              <p className="text-muted-foreground mb-6">{t("getRecommendationDesc")}</p>
              <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center mb-6 overflow-hidden">
                <img
                  src="/farmers-using-technology-in-field.jpg"
                  alt="Farmers using technology in field"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <Link href="/recommendation">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  {t("startAnalysis")}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
