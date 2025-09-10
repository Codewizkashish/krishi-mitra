"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  MapPin,
  Camera,
  Loader2,
  TrendingUp,
  Droplets,
  Thermometer,
  Calendar,
  Download,
  AlertTriangle,
  Leaf,
  Sprout,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

interface RecommendationResult {
  crops: Array<{
    name: string
    confidence: number
    expectedYield: string
    revenue: string
    profitLoss: string
    growthTime: string
    pesticides: string[]
    fertilizers: string[]
    weatherTips: string[]
    emergencyGuidelines: string[]
    season: string
    reasons: string[]
    yieldValue: number
    revenueValue: number
    image: string
  }>
  soilAnalysis: {
    ph: number
    nitrogen: string
    phosphorus: string
    potassium: string
    organicMatter: string
    nitrogenValue: number
    phosphorusValue: number
    potassiumValue: number
    organicMatterValue: number
  }
  weatherForecast: {
    temperature: string
    rainfall: string
    humidity: string
    weeklyForecast: Array<{
      day: string
      temp: number
      rainfall: number
      humidity: number
    }>
  }
  nearbyComparison: Array<{
    crop: string
    popularity: number
    avgYield: number
  }>
}

export default function RecommendationPage() {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<RecommendationResult | null>(null)
  const [formData, setFormData] = useState({
    location: "",
    farmSize: "",
    season: "",
    irrigation: "",
    budget: "",
    notes: "",
  })
  const [soilPhoto, setSoilPhoto] = useState<File | null>(null)
  const [leafPhoto, setLeafPhoto] = useState<File | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (type: "soil" | "leaf", file: File | null) => {
    if (type === "soil") {
      setSoilPhoto(file)
    } else {
      setLeafPhoto(file)
    }
  }

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setFormData((prev) => ({
            ...prev,
            location: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          }))
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!soilPhoto) {
      alert("Soil photo is mandatory for accurate recommendations")
      return
    }
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const mockResults: RecommendationResult = {
        crops: [
          {
            name: "Wheat",
            confidence: 92,
            expectedYield: "45-50 quintals/hectare",
            revenue: "₹1,25,000 - ₹1,40,000",
            profitLoss: "+₹85,000 profit",
            growthTime: "120-150 days",
            pesticides: ["Chlorpyrifos", "Imidacloprid"],
            fertilizers: ["Urea", "DAP", "Potash"],
            weatherTips: ["Avoid waterlogging", "Ensure proper drainage", "Monitor for rust disease"],
            emergencyGuidelines: [
              "In case of drought: Reduce irrigation frequency",
              "Flood protection: Create drainage channels",
            ],
            season: "Rabi",
            reasons: ["Optimal soil pH", "Suitable climate", "Good market demand", "Low water requirement"],
            yieldValue: 47.5,
            revenueValue: 132500,
            image: "/wheat-crop-field.jpg",
          },
          {
            name: "Mustard",
            confidence: 88,
            expectedYield: "18-22 quintals/hectare",
            revenue: "₹85,000 - ₹95,000",
            profitLoss: "+₹55,000 profit",
            growthTime: "90-120 days",
            pesticides: ["Cypermethrin", "Thiamethoxam"],
            fertilizers: ["NPK 10:26:26", "Sulphur"],
            weatherTips: ["Drought tolerant", "Avoid excessive moisture", "Good for cool weather"],
            emergencyGuidelines: ["Aphid attack: Use neem oil spray", "White rust: Apply fungicide"],
            season: "Rabi",
            reasons: ["Drought resistant", "Good oil content", "Market stability", "Crop rotation benefits"],
            yieldValue: 20,
            revenueValue: 90000,
            image: "/mustard-crop-yellow-flowers.jpg",
          },
          {
            name: "Peas",
            confidence: 75,
            expectedYield: "80-100 quintals/hectare",
            revenue: "₹60,000 - ₹75,000",
            profitLoss: "+₹35,000 profit",
            growthTime: "60-90 days",
            pesticides: ["Carbendazim", "Mancozeb"],
            fertilizers: ["Rhizobium culture", "Phosphorus"],
            weatherTips: ["Cool weather crop", "Avoid high temperatures", "Ensure good air circulation"],
            emergencyGuidelines: ["Powdery mildew: Increase spacing", "Pod borer: Use pheromone traps"],
            season: "Rabi",
            reasons: ["Nitrogen fixation", "Quick harvest", "Multiple uses", "Good companion crop"],
            yieldValue: 90,
            revenueValue: 67500,
            image: "/green-peas-crop-pods.jpg",
          },
        ],
        soilAnalysis: {
          ph: 7.2,
          nitrogen: "Medium",
          phosphorus: "High",
          potassium: "Medium",
          organicMatter: "Good",
          nitrogenValue: 65,
          phosphorusValue: 85,
          potassiumValue: 70,
          organicMatterValue: 80,
        },
        weatherForecast: {
          temperature: "15-25°C",
          rainfall: "200-300mm",
          humidity: "60-70%",
          weeklyForecast: [
            { day: "Mon", temp: 22, rainfall: 5, humidity: 65 },
            { day: "Tue", temp: 24, rainfall: 12, humidity: 70 },
            { day: "Wed", temp: 20, rainfall: 8, humidity: 68 },
            { day: "Thu", temp: 23, rainfall: 15, humidity: 72 },
            { day: "Fri", temp: 25, rainfall: 3, humidity: 60 },
            { day: "Sat", temp: 21, rainfall: 20, humidity: 75 },
            { day: "Sun", temp: 19, rainfall: 25, humidity: 80 },
          ],
        },
        nearbyComparison: [
          { crop: "Wheat", popularity: 85, avgYield: 45 },
          { crop: "Rice", popularity: 70, avgYield: 55 },
          { crop: "Sugarcane", popularity: 60, avgYield: 650 },
          { crop: "Cotton", popularity: 45, avgYield: 25 },
        ],
      }
      setResults(mockResults)
      setIsLoading(false)
    }, 3000)
  }

  const downloadPDF = () => {
    // Mock PDF download
    const link = document.createElement("a")
    link.href = "#"
    link.download = "crop-recommendation-guide.pdf"
    link.click()
    alert("PDF download started! (This is a demo)")
  }

  const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))"]

  if (results) {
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
                  Your Crop Recommendations
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  AI-powered analysis based on your soil conditions and farming parameters
                </p>
                <Button onClick={downloadPDF} className="mt-4 bg-primary hover:bg-primary/90">
                  <Download className="w-4 h-4 mr-2" />
                  Download Crop Guide (PDF)
                </Button>
              </motion.div>

              <div className="max-w-6xl mx-auto space-y-8">
                {/* Top 3 Crop Recommendations */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.crops.map((crop, index) => (
                    <motion.div
                      key={crop.name}
                      initial={{ opacity: 0, y: 50, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      className="relative"
                    >
                      <Card className="border-border/50 hover:shadow-xl transition-all duration-300 h-full overflow-hidden group">
                        <div className="relative">
                          <img
                            src={crop.image || "/placeholder.svg"}
                            alt={crop.name}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-4 right-4">
                            <Badge variant="secondary" className="bg-primary/90 text-primary-foreground">
                              #{index + 1} Recommended
                            </Badge>
                          </div>
                        </div>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-xl text-card-foreground">{crop.name}</CardTitle>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-primary">{crop.confidence}%</div>
                              <div className="text-xs text-muted-foreground">Confidence</div>
                            </div>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <motion.div
                              className="bg-primary h-2 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${crop.confidence}%` }}
                              transition={{ duration: 1, delay: index * 0.2 }}
                            />
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                <TrendingUp className="w-3 h-3" />
                                <span>Yield</span>
                              </div>
                              <p className="font-medium">{crop.expectedYield}</p>
                            </div>
                            <div>
                              <div className="flex items-center gap-1 text-muted-foreground mb-1">
                                <Calendar className="w-3 h-3" />
                                <span>Growth Time</span>
                              </div>
                              <p className="font-medium">{crop.growthTime}</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm font-medium text-primary">{crop.revenue}</p>
                            <p className="text-sm font-medium text-green-600">{crop.profitLoss}</p>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-medium text-muted-foreground">Required Inputs:</p>
                            <div className="flex flex-wrap gap-1">
                              {crop.fertilizers.slice(0, 2).map((fertilizer) => (
                                <Badge key={fertilizer} variant="outline" className="text-xs">
                                  {fertilizer}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-medium text-muted-foreground">Care Tips:</p>
                            <p className="text-xs text-card-foreground">{crop.weatherTips[0]}</p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3 text-orange-500" />
                              <p className="text-xs font-medium text-muted-foreground">Emergency Guide:</p>
                            </div>
                            <p className="text-xs text-card-foreground">{crop.emergencyGuidelines[0]}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Crop Comparison Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <Card className="border-border/50">
                      <CardHeader>
                        <CardTitle className="text-xl text-card-foreground">Expected Yield Comparison</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={results.crops}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                            <YAxis stroke="hsl(var(--muted-foreground))" />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "8px",
                              }}
                            />
                            <Bar dataKey="yieldValue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    <Card className="border-border/50">
                      <CardHeader>
                        <CardTitle className="text-xl text-card-foreground">Revenue Distribution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie
                              data={results.crops}
                              cx="50%"
                              cy="50%"
                              outerRadius={100}
                              fill="#8884d8"
                              dataKey="revenueValue"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                              {results.crops.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip
                              formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
                              contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "8px",
                              }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Enhanced Soil Analysis with Radar Chart */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="text-2xl text-card-foreground">Soil Analysis Report</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">pH Level</p>
                            <p className="text-2xl font-bold text-card-foreground">{results.soilAnalysis.ph}</p>
                            <p className="text-xs text-primary">Optimal</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Nitrogen</p>
                            <p className="text-lg font-semibold text-card-foreground">
                              {results.soilAnalysis.nitrogen}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Phosphorus</p>
                            <p className="text-lg font-semibold text-card-foreground">
                              {results.soilAnalysis.phosphorus}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Potassium</p>
                            <p className="text-lg font-semibold text-card-foreground">
                              {results.soilAnalysis.potassium}
                            </p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-card-foreground mb-4">Nutrient Balance</h4>
                          <ResponsiveContainer width="100%" height={250}>
                            <RadarChart
                              data={[
                                { nutrient: "Nitrogen", value: results.soilAnalysis.nitrogenValue },
                                { nutrient: "Phosphorus", value: results.soilAnalysis.phosphorusValue },
                                { nutrient: "Potassium", value: results.soilAnalysis.potassiumValue },
                                { nutrient: "Organic Matter", value: results.soilAnalysis.organicMatterValue },
                              ]}
                            >
                              <PolarGrid stroke="hsl(var(--border))" />
                              <PolarAngleAxis dataKey="nutrient" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                              <PolarRadiusAxis
                                angle={90}
                                domain={[0, 100]}
                                tick={{ fill: "hsl(var(--muted-foreground))" }}
                              />
                              <Radar
                                name="Soil Nutrients"
                                dataKey="value"
                                stroke="hsl(var(--primary))"
                                fill="hsl(var(--primary))"
                                fillOpacity={0.3}
                                strokeWidth={2}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Enhanced Weather Forecast with Line Chart */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="text-2xl text-card-foreground">Weather Forecast</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="flex items-center gap-4">
                            <Thermometer className="w-8 h-8 text-orange-500" />
                            <div>
                              <p className="text-sm text-muted-foreground">Temperature</p>
                              <p className="text-lg font-semibold text-card-foreground">
                                {results.weatherForecast.temperature}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <Droplets className="w-8 h-8 text-blue-500" />
                            <div>
                              <p className="text-sm text-muted-foreground">Expected Rainfall</p>
                              <p className="text-lg font-semibold text-card-foreground">
                                {results.weatherForecast.rainfall}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-primary font-bold">H</span>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Humidity</p>
                              <p className="text-lg font-semibold text-card-foreground">
                                {results.weatherForecast.humidity}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-card-foreground mb-4">7-Day Forecast</h4>
                          <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={results.weatherForecast.weeklyForecast}>
                              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                              <YAxis stroke="hsl(var(--muted-foreground))" />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "hsl(var(--card))",
                                  border: "1px solid hsl(var(--border))",
                                  borderRadius: "8px",
                                }}
                              />
                              <Line
                                type="monotone"
                                dataKey="temp"
                                stroke="hsl(var(--primary))"
                                strokeWidth={2}
                                dot={{ fill: "hsl(var(--primary))" }}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="text-2xl text-card-foreground">Crops Popular in Nearby Regions</CardTitle>
                      <p className="text-muted-foreground">Based on farmer data from your area</p>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={results.nearbyComparison}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="crop" stroke="hsl(var(--muted-foreground))" />
                          <YAxis stroke="hsl(var(--muted-foreground))" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                            }}
                          />
                          <Bar dataKey="popularity" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </motion.div>

                <div className="flex justify-center gap-4">
                  <Button onClick={() => setResults(null)} variant="outline">
                    Get New Recommendation
                  </Button>
                  <Button onClick={downloadPDF} className="bg-primary hover:bg-primary/90">
                    <Download className="w-4 h-4 mr-2" />
                    Download Full Guide
                  </Button>
                  <Button className="bg-secondary hover:bg-secondary/90">Save to History</Button>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    )
  }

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
                Get Crop Recommendation
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Upload your soil photo and get AI-powered crop recommendations tailored to your farm
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-card-foreground text-center">Farm Analysis Form</CardTitle>
                  <p className="text-center text-muted-foreground">All fields marked with * are mandatory</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-card-foreground">Soil Photo Analysis *</h3>
                      <div className="border-2 border-dashed border-primary/50 rounded-lg p-8 text-center hover:border-primary transition-colors bg-primary/5">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload("soil", e.target.files?.[0] || null)}
                          className="hidden"
                          id="soil-upload"
                          required
                        />
                        <label htmlFor="soil-upload" className="cursor-pointer">
                          <Camera className="w-12 h-12 text-primary mx-auto mb-4" />
                          <p className="text-lg font-medium text-card-foreground mb-2">
                            {soilPhoto ? soilPhoto.name : "Upload Soil Photo"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Required for accurate soil analysis and crop recommendations
                          </p>
                        </label>
                      </div>
                    </div>

                    {/* Location Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-card-foreground">Location & Farm Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="location">Farm Location *</Label>
                          <div className="flex gap-2">
                            <Input
                              id="location"
                              placeholder="Auto-detected or enter manually"
                              value={formData.location}
                              onChange={(e) => handleInputChange("location", e.target.value)}
                              required
                            />
                            <Button type="button" variant="outline" size="icon" onClick={getLocation}>
                              <MapPin className="w-4 h-4" />
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Click the pin icon to auto-detect your location
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="farmSize">Land Size (acres) *</Label>
                          <Input
                            id="farmSize"
                            type="number"
                            placeholder="e.g., 5"
                            value={formData.farmSize}
                            onChange={(e) => handleInputChange("farmSize", e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Farming Conditions */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-card-foreground">Farming Conditions</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="season">Season *</Label>
                          <Select onValueChange={(value) => handleInputChange("season", value)} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select season" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="kharif">Kharif</SelectItem>
                              <SelectItem value="rabi">Rabi</SelectItem>
                              <SelectItem value="zaid">Zaid</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="irrigation">Irrigation *</Label>
                          <Select onValueChange={(value) => handleInputChange("irrigation", value)} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select irrigation" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="yes">Yes - Full irrigation</SelectItem>
                              <SelectItem value="limited">Limited irrigation</SelectItem>
                              <SelectItem value="no">No - Rain-fed only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="budget">Budget (₹) *</Label>
                          <Input
                            id="budget"
                            type="number"
                            placeholder="e.g., 50000"
                            value={formData.budget}
                            onChange={(e) => handleInputChange("budget", e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Optional Leaf Photo */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-card-foreground">Additional Analysis (Optional)</h3>
                      <div className="space-y-2">
                        <Label>Leaf/Plant Photo (Optional)</Label>
                        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload("leaf", e.target.files?.[0] || null)}
                            className="hidden"
                            id="leaf-upload"
                          />
                          <label htmlFor="leaf-upload" className="cursor-pointer">
                            <Leaf className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">
                              {leafPhoto ? leafPhoto.name : "Upload leaf/plant photo for disease analysis"}
                            </p>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any specific requirements, challenges, or goals..."
                        value={formData.notes}
                        onChange={(e) => handleInputChange("notes", e.target.value)}
                        rows={3}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Analyzing Your Farm Data...
                        </>
                      ) : (
                        <>
                          <Sprout className="w-5 h-5 mr-2" />
                          Get Recommendation
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
