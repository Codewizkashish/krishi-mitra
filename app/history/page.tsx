"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Calendar, MapPin, TrendingUp, Download, Star } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts"

const mockHistory = [
  {
    id: 1,
    date: "2024-01-15",
    location: "Punjab, India",
    season: "Rabi",
    recommendedCrops: ["Wheat", "Mustard", "Peas"],
    confidence: 92,
    expectedRevenue: "₹1,25,000",
    status: "completed",
    feedback: 5,
    actualRevenue: 135000,
    actualYield: 48,
  },
  {
    id: 2,
    date: "2023-10-20",
    location: "Punjab, India",
    season: "Kharif",
    recommendedCrops: ["Rice", "Cotton", "Sugarcane"],
    confidence: 88,
    expectedRevenue: "₹98,000",
    status: "completed",
    feedback: 4,
    actualRevenue: 102000,
    actualYield: 42,
  },
  {
    id: 3,
    date: "2023-06-10",
    location: "Punjab, India",
    season: "Zaid",
    recommendedCrops: ["Fodder", "Watermelon", "Cucumber"],
    confidence: 85,
    expectedRevenue: "₹45,000",
    status: "completed",
    feedback: 5,
    actualRevenue: 48000,
    actualYield: 85,
  },
]

const performanceData = [
  { season: "Zaid 2023", expected: 45000, actual: 48000, yield: 85 },
  { season: "Kharif 2023", expected: 98000, actual: 102000, yield: 42 },
  { season: "Rabi 2024", expected: 125000, actual: 135000, yield: 48 },
]

export default function HistoryPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
                {t("historyTitle")}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("historyDesc")}</p>
            </motion.div>

            <div className="max-w-6xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-8"
              >
                <h2 className="font-heading text-2xl sm:text-3xl text-foreground mb-2">{t("performanceAnalytics")}</h2>
                <p className="text-muted-foreground">{t("cropPerformance")}</p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="border-border/50 shadow-lg">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl text-card-foreground flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        {t("revenueComparison")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis
                            dataKey="season"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tick={{ fill: "hsl(var(--muted-foreground))" }}
                          />
                          <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tick={{ fill: "hsl(var(--muted-foreground))" }}
                            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
                          />
                          <Tooltip
                            formatter={(value: number, name: string) => [
                              `₹${value.toLocaleString()}`,
                              name === "expected" ? t("expectedRevenue") : t("actualRevenue"),
                            ]}
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                              color: "hsl(var(--card-foreground))",
                            }}
                          />
                          <Legend
                            formatter={(value) => (value === "expected" ? t("expectedRevenue") : t("actualRevenue"))}
                          />
                          <Bar
                            dataKey="expected"
                            fill="hsl(var(--muted))"
                            name="expected"
                            radius={[4, 4, 0, 0]}
                            opacity={0.8}
                          />
                          <Bar dataKey="actual" fill="hsl(var(--primary))" name="actual" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <Card className="border-border/50 shadow-lg">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl text-card-foreground flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        {t("yieldTrends")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis
                            dataKey="season"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tick={{ fill: "hsl(var(--muted-foreground))" }}
                          />
                          <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tick={{ fill: "hsl(var(--muted-foreground))" }}
                            label={{
                              value: "Quintals/Hectare",
                              angle: -90,
                              position: "insideLeft",
                              style: { textAnchor: "middle", fill: "hsl(var(--muted-foreground))" },
                            }}
                          />
                          <Tooltip
                            formatter={(value: number) => [`${value} quintals/hectare`, "Yield"]}
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                              color: "hsl(var(--card-foreground))",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="yield"
                            stroke="hsl(var(--primary))"
                            strokeWidth={3}
                            dot={{
                              fill: "hsl(var(--primary))",
                              strokeWidth: 2,
                              r: 6,
                              stroke: "hsl(var(--background))",
                            }}
                            activeDot={{
                              r: 8,
                              fill: "hsl(var(--primary))",
                              stroke: "hsl(var(--background))",
                              strokeWidth: 2,
                            }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {mockHistory.map((record, index) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="border-border/50 hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <CardTitle className="text-xl text-card-foreground">
                          {t(record.season.toLowerCase())} Season Recommendation
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-accent/10 text-accent">
                            {record.confidence}% {t("confidence")}
                          </Badge>
                          <Badge variant="outline" className="border-primary/20 text-primary">
                            {record.status === "completed" ? "Completed" : "In Progress"}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Date</p>
                            <p className="font-medium text-card-foreground">{record.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">{t("location")}</p>
                            <p className="font-medium text-card-foreground">{record.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <TrendingUp className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">{t("revenue")}</p>
                            <p className="font-medium text-card-foreground">{record.expectedRevenue}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground mb-2">{t("topCrops")}</p>
                        <div className="flex flex-wrap gap-2">
                          {record.recommendedCrops.map((crop) => (
                            <Badge key={crop} variant="secondary" className="bg-primary/10 text-primary">
                              {crop}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {record.status === "completed" && (
                        <div className="bg-muted/30 rounded-lg p-4">
                          <h4 className="font-semibold text-card-foreground mb-2">Performance Results</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">{t("actualRevenue")}</p>
                              <p className="font-medium text-primary">₹{record.actualRevenue?.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Actual Yield</p>
                              <p className="font-medium text-card-foreground">{record.actualYield} quintals/hectare</p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Your Rating:</span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < record.feedback ? "fill-primary text-primary" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="group bg-transparent">
                          <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                          {t("downloadGuide")}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {mockHistory.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <p className="text-muted-foreground text-lg">{t("noHistory")}</p>
                <Button className="mt-4 bg-primary hover:bg-primary/90">{t("getRecommendation")}</Button>
              </motion.div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
