"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "hi"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // App branding
    appName: "KrishiMitra",
    tagline: "Smart Farming, Smarter Future",

    // Navigation
    home: "Home",
    getRecommendation: "Get Recommendation",
    history: "History",
    about: "About",
    login: "Login",
    signup: "Sign Up",

    // Hero section
    heroHeadline: "Empowering Farmers with AI",
    heroSubheading: "Choose the right crop, earn more, reduce risk",
    ctaButton: "Get Your Crop Recommendation",

    // Features
    aiRecommendation: "AI Crop Recommendation",
    aiRecommendationDesc: "Get personalized crop suggestions based on your soil and conditions",
    marketPrice: "Market Price Awareness",
    marketPriceDesc: "Stay updated with real-time market prices and trends",
    weatherPlanning: "Weather-Ready Planning",
    weatherPlanningDesc: "Plan your farming activities based on weather forecasts",
    communityInsights: "Community Crop Insights",
    communityInsightsDesc: "Learn from successful farmers in your region",

    // How it works
    howItWorks: "How It Works",
    step1: "Upload Soil Photo",
    step1Desc: "Take a clear photo of your soil for AI analysis",
    step2: "Add Farm Details",
    step2Desc: "Provide information about your farm location and conditions",
    step3: "AI Processes",
    step3Desc: "Our AI analyzes your data and soil composition",
    step4: "Get Best Crops",
    step4Desc: "Receive personalized crop recommendations",
    step5: "Full Care Guide",
    step5Desc: "Get complete farming guidance and care tips",

    // Get Recommendation Section
    getRecommendationTitle: "Ready to Get Your Crop Recommendations?",
    getRecommendationDesc:
      "Our AI analyzes your soil, weather, and farming conditions to recommend the best crops for maximum yield and profit.",
    startAnalysis: "Start Your Analysis",

    // About page
    aboutTitle: "About KrishiMitra",
    aboutDesc:
      "Empowering farmers with AI-driven crop recommendations for better yields and sustainable farming practices.",
    ourMission: "Our Mission",
    missionDesc:
      "To revolutionize agriculture through technology and help farmers make informed decisions for better crop yields and sustainable farming.",
    ourVision: "Our Vision",
    visionDesc:
      "A world where every farmer has access to intelligent farming solutions that maximize productivity while preserving the environment.",
    ourValues: "Our Values",
    innovation: "Innovation",
    innovationDesc: "Continuously developing cutting-edge solutions for modern farming challenges.",
    sustainability: "Sustainability",
    sustainabilityDesc: "Promoting eco-friendly farming practices for a greener future.",
    empowerment: "Empowerment",
    empowermentDesc: "Giving farmers the tools and knowledge they need to succeed.",

    // History page
    historyTitle: "Your Farming History",
    historyDesc: "Track your farming progress and analyze your crop performance over time.",
    noHistory: "No farming history available yet. Start by getting your first crop recommendation!",
    performanceAnalytics: "Performance Analytics",
    yieldTrends: "Yield Trends Over Time",
    revenueComparison: "Revenue Comparison",
    expectedRevenue: "Expected Revenue",
    actualRevenue: "Actual Revenue",
    cropPerformance: "Crop Performance Summary",

    // Form labels
    soilPhoto: "Soil Photo",
    leafPhoto: "Leaf Photo (Optional)",
    season: "Season",
    location: "Location",
    landSize: "Land Size (acres)",
    irrigation: "Irrigation Available",
    budget: "Budget (₹)",
    submit: "Get Recommendation",
    uploadPhoto: "Upload Photo",
    detectLocation: "Detect My Location",
    manualLocation: "Enter Manually",

    // Seasons
    kharif: "Kharif (Monsoon)",
    rabi: "Rabi (Winter)",
    zaid: "Zaid (Summer)",

    // Results
    topCrops: "Top Recommended Crops",
    confidence: "Confidence Score",
    revenue: "Expected Revenue",
    profit: "Profit Analysis",
    growthTime: "Growth Time",
    pesticides: "Required Pesticides",
    fertilizers: "Required Fertilizers",
    careTips: "Weather-based Care Tips",
    emergencyGuidelines: "Emergency Guidelines",
    downloadGuide: "Download Crop Guide",
    soilAnalysis: "Soil Analysis",
    weatherForecast: "Weather Forecast",
    nearbyRegions: "Popular Crops in Nearby Regions",

    // Common
    yes: "Yes",
    no: "No",
    limited: "Limited",
    days: "days",
    rupees: "₹",
    loading: "Loading...",
    error: "Error",
    success: "Success",

    // Footer
    contact: "Contact Us",
    backToTop: "Back to Top",
    allRightsReserved: "All rights reserved.",

    // Testimonials
    testimonials: "What Farmers Say",
    testimonial1: "KrishiMitra helped me increase my crop yield by 40%. The AI recommendations are spot-on!",
    testimonial2: "The weather-based care tips saved my crops during unexpected rains. Highly recommended!",
    testimonial3: "Easy to use and very accurate. My farming profits have improved significantly.",

    // FAQ
    faq: "Frequently Asked Questions",
    faqQ1: "How accurate are the crop recommendations?",
    faqA1: "Our AI model has 95% accuracy based on soil analysis, weather data, and regional farming patterns.",
    faqQ2: "Is the service free to use?",
    faqA2:
      "Yes, basic crop recommendations are completely free. Premium features are available for advanced analytics.",
    faqQ3: "What if I don't have irrigation facilities?",
    faqA3: "Our system considers irrigation availability and recommends crops suitable for rain-fed agriculture.",
  },
  hi: {
    // App branding
    appName: "KrishiMitra",
    tagline: "स्मार्ट खेती, स्मार्ट भविष्य",

    // Navigation
    home: "होम",
    getRecommendation: "सुझाव पाएं",
    history: "इतिहास",
    about: "हमारे बारे में",
    login: "लॉगिन",
    signup: "साइन अप",

    // Hero section
    heroHeadline: "AI के साथ किसानों को सशक्त बनाना",
    heroSubheading: "सही फसल चुनें, अधिक कमाएं, जोखिम कम करें",
    ctaButton: "अपनी फसल की सिफारिश पाएं",

    // Features
    aiRecommendation: "AI फसल सिफारिश",
    aiRecommendationDesc: "अपनी मिट्टी और परिस्थितियों के आधार पर व्यक्तिगत फसल सुझाव पाएं",
    marketPrice: "बाजार मूल्य जागरूकता",
    marketPriceDesc: "वास्तविक समय के बाजार मूल्यों और रुझानों से अपडेट रहें",
    weatherPlanning: "मौसम-तैयार योजना",
    weatherPlanningDesc: "मौसम पूर्वानुमान के आधार पर अपनी खेती की गतिविधियों की योजना बनाएं",
    communityInsights: "समुदायिक फसल अंतर्दृष्टि",
    communityInsightsDesc: "अपने क्षेत्र के सफल किसानों से सीखें",

    // How it works
    howItWorks: "यह कैसे काम करता है",
    step1: "मिट्टी की फोटो अपलोड करें",
    step1Desc: "AI विश्लेषण के लिए अपनी मिट्टी की स्पष्ट तस्वीर लें",
    step2: "खेत का विवरण जोड़ें",
    step2Desc: "अपने खेत के स्थान और परिस्थितियों के बारे में जानकारी प्रदान करें",
    step3: "AI प्रक्रिया",
    step3Desc: "हमारा AI आपके डेटा और मिट्टी की संरचना का विश्लेषण करता है",
    step4: "सर्वोत्तम फसलें पाएं",
    step4Desc: "व्यक्तिगत फसल सिफारिशें प्राप्त करें",
    step5: "पूर्ण देखभाल गाइड",
    step5Desc: "पूर्ण खेती मार्गदर्शन और देखभाल सुझाव प्राप्त करें",

    // Get Recommendation Section
    getRecommendationTitle: "अपनी फसल की सिफारिशें पाने के लिए तैयार हैं?",
    getRecommendationDesc:
      "हमारा AI आपकी मिट्टी, मौसम और खेती की परिस्थितियों का विश्लेषण करके अधिकतम उत्पादन और लाभ के लिए सर्वोत्तम फसलों की सिफारिश करता है।",
    startAnalysis: "अपना विश्लेषण शुरू करें",

    // About page
    aboutTitle: "KrishiMitra के बारे में",
    aboutDesc: "बेहतर उत्पादन और टिकाऊ खेती प्रथाओं के लिए AI-संचालित फसल सिफारिशों के साथ किसानों को सशक्त बनाना।",
    ourMission: "हमारा मिशन",
    missionDesc:
      "प्रौद्योगिकी के माध्यम से कृषि में क्रांति लाना और किसानों को बेहतर फसल उत्पादन और टिकाऊ खेती के लिए सूचित निर्णय लेने में मदद करना।",
    ourVision: "हमारा दृष्टिकोण",
    visionDesc:
      "एक ऐसी दुनिया जहां हर किसान के पास बुद्धिमान खेती समाधानों तक पहुंच हो जो पर्यावरण को संरक्षित करते हुए उत्पादकता को अधिकतम करे।",
    ourValues: "हमारे मूल्य",
    innovation: "नवाचार",
    innovationDesc: "आधुनिक खेती की चुनौतियों के लिए अत्याधुनिक समाधान निरंतर विकसित करना।",
    sustainability: "स्थिरता",
    sustainabilityDesc: "हरित भविष्य के लिए पर्यावरण-अनुकूल खेती प्रथाओं को बढ़ावा देना।",
    empowerment: "सशक्तिकरण",
    empowermentDesc: "किसानों को सफल होने के लिए आवश्यक उपकरण और ज्ञान प्रदान करना।",

    // History page
    historyTitle: "आपका खेती इतिहास",
    historyDesc: "अपनी खेती की प्रगति को ट्रैक करें और समय के साथ अपनी फसल के प्रदर्शन का विश्लेषण करें।",
    noHistory: "अभी तक कोई खेती इतिहास उपलब्ध नहीं है। अपनी पहली फसल सिफारिश प्राप्त करके शुरुआत करें!",
    performanceAnalytics: "प्रदर्शन विश्लेषण",
    yieldTrends: "समय के साथ उत्पादन रुझान",
    revenueComparison: "आय तुलना",
    expectedRevenue: "अपेक्षित आय",
    actualRevenue: "वास्तविक आय",
    cropPerformance: "फसल प्रदर्शन सारांश",

    // Form labels
    soilPhoto: "मिट्टी की फोटो",
    leafPhoto: "पत्ती की फोटो (वैकल्पिक)",
    season: "मौसम",
    location: "स्थान",
    landSize: "भूमि का आकार (एकड़)",
    irrigation: "सिंचाई उपलब्ध",
    budget: "बजट (₹)",
    submit: "सिफारिश पाएं",
    uploadPhoto: "फोटो अपलोड करें",
    detectLocation: "मेरा स्थान खोजें",
    manualLocation: "मैन्युअल रूप से दर्ज करें",

    // Seasons
    kharif: "खरीफ (मानसून)",
    rabi: "रबी (सर्दी)",
    zaid: "जायद (गर्मी)",

    // Results
    topCrops: "शीर्ष अनुशंसित फसलें",
    confidence: "विश्वास स्कोर",
    revenue: "अपेक्षित आय",
    profit: "लाभ विश्लेषण",
    growthTime: "विकास समय",
    pesticides: "आवश्यक कीटनाशक",
    fertilizers: "आवश्यक उर्वरक",
    careTips: "मौसम-आधारित देखभाल सुझाव",
    emergencyGuidelines: "आपातकालीन दिशानिर्देश",
    downloadGuide: "फसल गाइड डाउनलोड करें",
    soilAnalysis: "मिट्टी विश्लेषण",
    weatherForecast: "मौसम पूर्वानुमान",
    nearbyRegions: "आस-पास के क्षेत्रों में लोकप्रिय फसलें",

    // Common
    yes: "हाँ",
    no: "नहीं",
    limited: "सीमित",
    days: "दिन",
    rupees: "₹",
    loading: "लोड हो रहा है...",
    error: "त्रुटि",
    success: "सफलता",

    // Footer
    contact: "संपर्क करें",
    backToTop: "शीर्ष पर वापस",
    allRightsReserved: "सभी अधिकार सुरक्षित।",

    // Testimonials
    testimonials: "किसान क्या कहते हैं",
    testimonial1: "KrishiMitra ने मेरी फसल की उत्पादकता 40% बढ़ाने में मदद की। AI सिफारिशें बिल्कुल सटीक हैं!",
    testimonial2: "मौसम-आधारित देखभाल सुझावों ने अप्रत्याशित बारिश के दौरान मेरी फसलों को बचाया। अत्यधिक अनुशंसित!",
    testimonial3: "उपयोग में आसान और बहुत सटीक। मेरे खेती के मुनाफे में काफी सुधार हुआ है।",

    // FAQ
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    faqQ1: "फसल सिफारिशें कितनी सटीक हैं?",
    faqA1: "हमारे AI मॉडल की मिट्टी विश्लेषण, मौसम डेटा और क्षेत्रीय खेती पैटर्न के आधार पर 95% सटीकता है।",
    faqQ2: "क्या यह सेवा उपयोग करने के लिए मुफ्त है?",
    faqA2: "हाँ, बुनियादी फसल सिफारिशें पूरी तरह से मुफ्त हैं। उन्नत विश्लेषण के लिए प्रीमियम सुविधाएं उपलब्ध हैं।",
    faqQ3: "यदि मेरे पास सिंचाई सुविधाएं नहीं हैं तो क्या होगा?",
    faqA3: "हमारा सिस्टम सिंचाई उपलब्धता को ध्यान में रखता है और वर्षा आधारित कृषि के लिए उपयुक्त फसलों की सिफारिश करता है।",
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("krishimitra-language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "hi")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("krishimitra-language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
