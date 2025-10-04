"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Sprout, Flame, Lightbulb, DollarSign, ArrowLeft, ArrowRight } from "lucide-react"
import { SparkOne } from "./sparks/spark-one"
import { SparkTwo } from "./sparks/spark-two"
import { SparkThree } from "./sparks/spark-three"
import { SparkFour } from "./sparks/spark-four"

interface SparkJourneyProps {
  currentStep: number
}

export function SparkJourney({ currentStep }: SparkJourneyProps) {
  const router = useRouter()
  const [sparkData, setSparkData] = useState<Record<string, any>>({})

  useEffect(() => {
    const saved = localStorage.getItem("businessSparkData")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSparkData(parsed)
        console.log("[v0] Loaded spark data from localStorage:", parsed)
      } catch (error) {
        console.error("[v0] Failed to parse saved data:", error)
      }
    }
  }, [currentStep])

  const saveSparkData = (step: number, data: any) => {
    const updated = { ...sparkData, [step]: data }
    setSparkData(updated)
    localStorage.setItem("businessSparkData", JSON.stringify(updated))
    console.log("[v0] Saved spark data to localStorage:", updated)
  }

  const handleNext = () => {
    if (currentStep < 4) {
      router.push(`/spark/${currentStep + 1}`)
    } else {
      router.push("/spark-map")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      router.push(`/spark/${currentStep - 1}`)
    } else {
      router.push("/")
    }
  }

  const steps = [
    { number: 1, icon: Sprout, title: "Planting", subtitle: "Skills You're Growing", color: "green" },
    { number: 2, icon: Flame, title: "Fire", subtitle: "Passions That Energize You", color: "orange" },
    { number: 3, icon: Lightbulb, title: "Lightbulb", subtitle: "Problems You Can Solve", color: "yellow" },
    { number: 4, icon: DollarSign, title: "Coin", subtitle: "Things People Will Pay For", color: "blue" },
  ]

  const currentStepData = steps[currentStep - 1]
  const Icon = currentStepData.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <span className="text-sm text-muted-foreground">Step {currentStep} of 4</span>
          </div>
          <Progress value={(currentStep / 4) * 100} className="h-2" />
        </div>

        {/* Step Header */}
        <Card className="p-6 mb-8 bg-white/80 backdrop-blur">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full bg-${currentStepData.color}-100 flex items-center justify-center`}>
              <Icon className={`w-8 h-8 text-${currentStepData.color}-600`} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">
                Spark {currentStep}: {currentStepData.title}
              </h1>
              <p className="text-lg text-muted-foreground">{currentStepData.subtitle}</p>
            </div>
          </div>
        </Card>

        {/* Spark Content */}
        <div className="mb-8">
          {currentStep === 1 && <SparkOne data={sparkData[1]} onSave={(data) => saveSparkData(1, data)} />}
          {currentStep === 2 && <SparkTwo data={sparkData[2]} onSave={(data) => saveSparkData(2, data)} />}
          {currentStep === 3 && <SparkThree data={sparkData[3]} onSave={(data) => saveSparkData(3, data)} />}
          {currentStep === 4 && <SparkFour data={sparkData[4]} onSave={(data) => saveSparkData(4, data)} />}
        </div>

        {/* Navigation */}
        <div className="flex justify-end">
          <Button size="lg" onClick={handleNext}>
            {currentStep < 4 ? "Continue to Next Spark" : "View Your Expertise Map"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}
