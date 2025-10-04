"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkFourProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkFour({ data, onSave }: SparkFourProps) {
  const [monetization, setMonetization] = useState<string[]>(data?.monetization || [])
  const [currentIdea, setCurrentIdea] = useState("")
  const [reflections, setReflections] = useState({
    paying: data?.reflections?.paying || "",
    models: data?.reflections?.models || "",
    value: data?.reflections?.value || "",
    start: data?.reflections?.start || "",
  })

  useEffect(() => {
    onSave({ monetization, reflections })
  }, [monetization, reflections])

  const addIdea = () => {
    if (currentIdea.trim() && !monetization.includes(currentIdea.trim())) {
      setMonetization([...monetization, currentIdea.trim()])
      setCurrentIdea("")
    }
  }

  const removeIdea = (idea: string) => {
    setMonetization(monetization.filter((i) => i !== idea))
  }

  const prompts = [
    {
      id: "paying",
      question: "Who would benefit most from solving the problems you identified? Who would pay for a solution?",
      aiHint:
        'Be specific: "busy parents," "high school students preparing for college," "small business owners," etc.',
    },
    {
      id: "models",
      question: "What business models could work for your idea?",
      aiHint:
        "Examples: One-time product, subscription service, coaching/consulting, digital downloads, courses, affiliate marketing, advertising, marketplace/platform",
    },
    {
      id: "value",
      question: "What would make your solution worth paying for? What unique value do you offer?",
      aiHint:
        "Think about: time saved, money saved, convenience, quality, personalization, community, expertise, or emotional benefit",
    },
    {
      id: "start",
      question: "How could you start small and test your idea with minimal investment?",
      aiHint:
        "You don't need a perfect product or big budget. What's the simplest version you could launch to get feedback?",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Business models",
      prompt: "What business models would work best for my specific situation?",
    },
    {
      label: "Pricing strategy",
      prompt: "How should I price my offering? What are market rates?",
    },
    {
      label: "Target customers",
      prompt: "Who are my ideal customers willing to pay for this solution?",
    },
    {
      label: "Start small",
      prompt: "How can I start small and test my idea with minimal investment?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h2 className="text-xl font-semibold mb-3">Welcome to Spark 4: Coin</h2>
        <p className="text-muted-foreground mb-4">
          A hobby becomes a business when people are willing to pay for the value you create. Let's explore how you can
          turn your skills, passions, and problem-solving abilities into income.
        </p>
        <div className="bg-white p-4 rounded-lg">
          <p className="text-sm font-medium mb-2">The Monetization Mindset:</p>
          <p className="text-sm text-muted-foreground">
            Making money isn't greedy - it's how you create sustainable impact. When people pay for your solution,
            they're voting with their wallet that you're creating real value.
          </p>
        </div>
      </Card>

      {/* Monetization Ideas Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Monetization Ideas</h3>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a monetization idea and press Enter or click Add..."
            value={currentIdea}
            onChange={(e) => setCurrentIdea(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addIdea()}
          />
          <Button onClick={addIdea}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {monetization.map((idea) => (
            <Badge key={idea} variant="secondary" className="text-sm py-2 px-3 bg-blue-100">
              {idea}
              <button onClick={() => removeIdea(idea)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {monetization.length === 0 && (
            <p className="text-sm text-muted-foreground italic">
              No monetization ideas yet. How could you get paid for your value?
            </p>
          )}
        </div>
      </Card>

      <AIAssistant
        sparkType="monetization"
        userContext={{ monetization, reflections }}
        promptTemplates={aiPromptTemplates}
      />

      {/* Reflection Prompts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Deep Dive: Build Your Business Model</h3>
        {prompts.map((prompt) => (
          <Card key={prompt.id} className="p-6">
            <div className="flex items-start gap-3 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-medium mb-2">{prompt.question}</h4>
                <p className="text-sm text-muted-foreground mb-4">{prompt.aiHint}</p>
                <Textarea
                  placeholder="Write your thoughts here..."
                  value={reflections[prompt.id as keyof typeof reflections]}
                  onChange={(e) => setReflections({ ...reflections, [prompt.id]: e.target.value })}
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-2">Your Monetization Summary</h3>
        <p className="text-sm text-muted-foreground">
          You've identified <strong>{monetization.length} monetization ideas</strong>.
          {monetization.length >= 2
            ? " Excellent! You have multiple paths to explore for generating revenue."
            : " Try to brainstorm at least 2-3 different ways you could monetize your business idea."}
        </p>
      </Card>
    </div>
  )
}
