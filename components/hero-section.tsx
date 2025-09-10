"use client"

import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { ArrowRight, Sparkles } from "lucide-react"
import { useRef } from "react"

export function HeroSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const scrollToRecommendation = () => {
    const element = document.getElementById("get-recommendation")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [0, 5, -5, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration: 4,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted to-background">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('/agricultural-field-pattern.jpg')`,
            backgroundSize: "400px 400px",
          }}
        />
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Enhanced Floating Elements */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="absolute -top-10 left-10 text-primary/30"
          >
            <Sparkles className="w-8 h-8" />
          </motion.div>
          <motion.div
            variants={{
              animate: {
                y: [10, -10, 10],
                rotate: [0, -5, 5, 0],
                scale: [1, 1.2, 1],
                transition: {
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                },
              },
            }}
            animate="animate"
            className="absolute -top-5 right-10 text-accent/30"
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>

          {/* Main Headline with enhanced animation */}
          <motion.h1
            variants={itemVariants}
            className="font-samarkan text-4xl sm:text-5xl lg:text-7xl text-primary mb-6 text-balance"
          >
            <motion.span
              initial={{ opacity: 0, rotateX: -90 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="inline-block"
            >
              {t("heroHeadline")}
            </motion.span>
          </motion.h1>

          {/* Subheading with typewriter effect */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty"
          >
            {t("heroSubheading")}
          </motion.p>

          {/* Enhanced CTA Button */}
          <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              onClick={scrollToRecommendation}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold group relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10 flex items-center">
                {t("ctaButton")}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </motion.div>

          {/* Enhanced Hero Image */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
              visible: {
                opacity: 1,
                scale: 1,
                rotateY: 0,
                transition: {
                  duration: 1.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                },
              },
            }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-3xl">
              <motion.img
                src="/modern-farmer-using-smartphone-in-green-field.jpg"
                alt="Farmer using KrishiMitra app"
                className="rounded-2xl shadow-2xl w-full h-auto"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl" />

              <motion.div
                animate={{
                  y: [-5, 5, -5],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-medium text-card-foreground">AI Active</span>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [5, -5, 5],
                  rotate: [0, -2, 2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-card-foreground">92% Match</span>
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
