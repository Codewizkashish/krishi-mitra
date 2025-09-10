"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navbar() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const scrollToSection = (sectionId: string) => {
    if (pathname !== "/") {
      // If not on home page, navigate to home first then scroll
      window.location.href = `/#${sectionId}`
      return
    }

    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  const isActive = (path: string) => pathname === path

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Tagline */}
          <Link href="/" className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">K</span>
              </div>
              <div>
                <h1 className="font-samarkan text-xl text-primary">{t("appName")}</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">{t("tagline")}</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors ${
                isActive("/") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              {t("home")}
            </Link>
            <Link
              href="/recommendation"
              className={`transition-colors ${
                isActive("/recommendation") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              {t("getRecommendation")}
            </Link>
            <Link
              href="/history"
              className={`transition-colors ${
                isActive("/history") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              {t("history")}
            </Link>
            <Link
              href="/about"
              className={`transition-colors ${
                isActive("/about") ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              {t("about")}
            </Link>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-2">
            <div className="hidden sm:flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                {t("login")}
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                {t("signup")}
              </Button>
            </div>
            <ThemeToggle />
            <LanguageToggle />

            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 transition-colors w-full text-left ${
                  isActive("/") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
              >
                {t("home")}
              </Link>
              <Link
                href="/recommendation"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 transition-colors w-full text-left ${
                  isActive("/recommendation") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
              >
                {t("getRecommendation")}
              </Link>
              <Link
                href="/history"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 transition-colors w-full text-left ${
                  isActive("/history") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
              >
                {t("history")}
              </Link>
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 transition-colors w-full text-left ${
                  isActive("/about") ? "text-primary font-medium" : "text-foreground hover:text-primary"
                }`}
              >
                {t("about")}
              </Link>
              <div className="flex space-x-2 px-3 py-2 sm:hidden">
                <Button variant="ghost" size="sm" className="flex-1">
                  {t("login")}
                </Button>
                <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                  {t("signup")}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
