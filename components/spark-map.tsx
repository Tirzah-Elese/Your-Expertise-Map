"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sprout, Flame, Lightbulb, DollarSign, Download, RotateCcw, Sparkles, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function SparkMap() {
  const router = useRouter()
  const [sparkData, setSparkData] = useState<Record<string, any>>({})
  const [businessIdeas, setBusinessIdeas] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("businessSparkData")
    if (saved) {
      const data = JSON.parse(saved)
      setSparkData(data)
      generateBusinessIdeas(data)
    }
  }, [])

  const generateBusinessIdeas = async (data: Record<string, any>) => {
    setIsGenerating(true)
    try {
      const context = {
        skills: data[1]?.skills || [],
        passions: data[2]?.passions || [],
        problems: data[3]?.problems || [],
        monetization: data[4]?.monetization || [],
      }

      const prompt = `Based on this person's profile, suggest 3 specific, actionable business ideas:

Skills: ${context.skills.join(", ")}
Passions: ${context.passions.join(", ")}
Problems they can solve: ${context.problems.join(", ")}
Monetization ideas: ${context.monetization.join(", ")}

For each business idea, provide:
1. A clear business name/concept
2. Who the target customer is
3. How they would make money
4. Why this matches their unique combination

Format each idea as a numbered list (1., 2., 3.) with clear sections.`

      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          context: JSON.stringify(context),
          sparkType: "monetization",
        }),
      })

      if (!res.ok) throw new Error("Failed to generate ideas")

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      let fullResponse = ""

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          fullResponse += decoder.decode(value)
        }
      }

      setBusinessIdeas([fullResponse])
    } catch (error) {
      console.error("[v0] Failed to generate business ideas:", error)
      setBusinessIdeas([
        "Unable to generate ideas at this time. Please review your sparks and consider how they intersect.",
      ])
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    const content = generateWorkbookContent()
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "yourexpertise-map-workbook.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  const generateWorkbookContent = () => {
    let content = "YOUREXPERTISE MAP - MONETIZE YOU WORKBOOK\n"
    content += "=".repeat(50) + "\n\n"

    content += "SPARK 1: PLANTING - Skills You're Growing\n"
    content += "-".repeat(50) + "\n"
    if (sparkData[1]?.skills?.length) {
      content += "My Skills:\n"
      sparkData[1].skills.forEach((skill: string) => {
        content += `  • ${skill}\n`
      })
      content += "\n"
    }
    if (sparkData[1]?.reflections) {
      Object.entries(sparkData[1].reflections).forEach(([key, value]) => {
        if (value) {
          content += `${key}:\n${value}\n\n`
        }
      })
    }

    content += "\nSPARK 2: FIRE - Passions That Energize You\n"
    content += "-".repeat(50) + "\n"
    if (sparkData[2]?.passions?.length) {
      content += "My Passions:\n"
      sparkData[2].passions.forEach((passion: string) => {
        content += `  • ${passion}\n`
      })
      content += "\n"
    }
    if (sparkData[2]?.reflections) {
      Object.entries(sparkData[2].reflections).forEach(([key, value]) => {
        if (value) {
          content += `${key}:\n${value}\n\n`
        }
      })
    }

    content += "\nSPARK 3: LIGHTBULB - Problems You Can Solve\n"
    content += "-".repeat(50) + "\n"
    if (sparkData[3]?.problems?.length) {
      content += "Problems I Can Solve:\n"
      sparkData[3].problems.forEach((problem: string) => {
        content += `  • ${problem}\n`
      })
      content += "\n"
    }
    if (sparkData[3]?.reflections) {
      Object.entries(sparkData[3].reflections).forEach(([key, value]) => {
        if (value) {
          content += `${key}:\n${value}\n\n`
        }
      })
    }

    content += "\nSPARK 4: COIN - Things People Will Pay For\n"
    content += "-".repeat(50) + "\n"
    if (sparkData[4]?.monetization?.length) {
      content += "Monetization Ideas:\n"
      sparkData[4].monetization.forEach((idea: string) => {
        content += `  • ${idea}\n`
      })
      content += "\n"
    }
    if (sparkData[4]?.reflections) {
      Object.entries(sparkData[4].reflections).forEach(([key, value]) => {
        if (value) {
          content += `${key}:\n${value}\n\n`
        }
      })
    }

    if (businessIdeas.length > 0) {
      content += "\nYOUR PERSONALIZED BUSINESS IDEAS\n"
      content += "=".repeat(50) + "\n\n"
      businessIdeas.forEach((idea) => {
        content += idea + "\n\n"
      })
    }

    return content
  }

  const handleRestart = () => {
    if (confirm("Are you sure you want to start over? This will clear all your progress.")) {
      localStorage.removeItem("businessSparkData")
      router.push("/")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-5xl font-bold text-balance">Your Expertise Map</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Congratulations! You've completed your discovery journey. Here's everything you've uncovered.
          </p>
        </div>

        {/* Spark Summary Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Spark 1 */}
          <Card className="p-6 bg-green-50 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <Sprout className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Spark 1: Planting</h3>
                <p className="text-sm text-muted-foreground">Skills You're Growing</p>
              </div>
            </div>
            <div className="space-y-2">
              {sparkData[1]?.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {sparkData[1].skills.map((skill: string) => (
                    <Badge key={skill} variant="secondary" className="bg-green-100">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No skills recorded</p>
              )}
            </div>
          </Card>

          {/* Spark 2 */}
          <Card className="p-6 bg-orange-50 border-orange-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Spark 2: Fire</h3>
                <p className="text-sm text-muted-foreground">Passions That Energize You</p>
              </div>
            </div>
            <div className="space-y-2">
              {sparkData[2]?.passions?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {sparkData[2].passions.map((passion: string) => (
                    <Badge key={passion} variant="secondary" className="bg-orange-100">
                      {passion}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No passions recorded</p>
              )}
            </div>
          </Card>

          {/* Spark 3 */}
          <Card className="p-6 bg-yellow-50 border-yellow-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Spark 3: Lightbulb</h3>
                <p className="text-sm text-muted-foreground">Problems You Can Solve</p>
              </div>
            </div>
            <div className="space-y-2">
              {sparkData[3]?.problems?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {sparkData[3].problems.map((problem: string) => (
                    <Badge key={problem} variant="secondary" className="bg-yellow-100">
                      {problem}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No problems recorded</p>
              )}
            </div>
          </Card>

          {/* Spark 4 */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Spark 4: Coin</h3>
                <p className="text-sm text-muted-foreground">Things People Will Pay For</p>
              </div>
            </div>
            <div className="space-y-2">
              {sparkData[4]?.monetization?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {sparkData[4].monetization.map((idea: string) => (
                    <Badge key={idea} variant="secondary" className="bg-blue-100">
                      {idea}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No monetization ideas recorded</p>
              )}
            </div>
          </Card>
        </div>

        <Card className="p-8 mb-8 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold">Your Personalized Business Ideas</h2>
          </div>

          {isGenerating ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-purple-600 mr-3" />
              <p className="text-muted-foreground">Analyzing your sparks and generating business ideas...</p>
            </div>
          ) : businessIdeas.length > 0 ? (
            <div className="bg-white p-6 rounded-lg">
              <p className="text-sm text-muted-foreground mb-4">
                Based on your unique combination of skills, passions, problems, and monetization ideas, here are
                specific business opportunities tailored for you:
              </p>
              <div className="prose prose-sm max-w-none">
                {businessIdeas.map((idea, idx) => (
                  <div key={idx} className="whitespace-pre-wrap text-sm leading-relaxed">
                    {idea}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Complete all four sparks to receive personalized business ideas based on your unique profile.
              </p>
            </div>
          )}
        </Card>

        {/* Business Idea Intersection */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <h2 className="text-2xl font-bold mb-4 text-center">Where Your Sparks Intersect</h2>
          <p className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
            Your ideal business lives at the intersection of what you're good at, what you love, what the world needs,
            and what people will pay for. Look for connections between your sparks.
          </p>

          <div className="bg-white p-6 rounded-lg">
            <h3 className="font-semibold mb-3">Questions to Refine Your Business Idea:</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Which of your skills could solve one of the problems you identified?</span>
              </li>
              <li className="flex gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Which problems align with your passions?</span>
              </li>
              <li className="flex gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Who would pay for a solution that combines your unique skills and passions?</span>
              </li>
              <li className="flex gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>What's the simplest version of this business you could start today?</span>
              </li>
            </ul>
          </div>
        </Card>

        {/* Next Steps */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Your Next Steps</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-purple-600">1</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Validate Your Idea</h4>
                <p className="text-sm text-muted-foreground">
                  Talk to potential customers. Do they actually have the problem you want to solve? Would they pay for
                  your solution?
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-purple-600">2</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Start Small</h4>
                <p className="text-sm text-muted-foreground">
                  Create a minimum viable product or service. Don't wait for perfection - launch something simple and
                  learn from real feedback.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-purple-600">3</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Get Your First Customer</h4>
                <p className="text-sm text-muted-foreground">
                  Focus on getting one paying customer. That first sale proves your business idea has real value.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-purple-600">4</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Iterate and Improve</h4>
                <p className="text-sm text-muted-foreground">
                  Listen to feedback, make improvements, and keep learning. Every successful business evolves over time.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button size="lg" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download Your Workbook
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.push("/spark/1")}>
            Review Your Sparks
          </Button>
          <Button size="lg" variant="outline" onClick={handleRestart}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Start Over
          </Button>
        </div>
      </div>
    </div>
  )
}
