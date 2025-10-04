"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkTwoProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkTwo({ data, onSave }: SparkTwoProps) {
  const [passions, setPassions] = useState<string[]>(data?.passions || [])
  const [currentPassion, setCurrentPassion] = useState("")
  const [reflections, setReflections] = useState({
    loseTrack: data?.reflections?.loseTrack || "",
    excited: data?.reflections?.excited || "",
    values: data?.reflections?.values || "",
    energy: data?.reflections?.energy || "",
  })

  useEffect(() => {
    onSave({ passions, reflections })
  }, [passions, reflections])

  const addPassion = () => {
    if (currentPassion.trim() && !passions.includes(currentPassion.trim())) {
      setPassions([...passions, currentPassion.trim()])
      setCurrentPassion("")
    }
  }

  const removePassion = (passion: string) => {
    setPassions(passions.filter((p) => p !== passion))
  }

  const prompts = [
    {
      id: "loseTrack",
      question: "What activities make you lose track of time?",
      aiHint: 'When you\'re in "flow state," hours feel like minutes. What puts you in that zone?',
    },
    {
      id: "excited",
      question: "What topics do you love talking about, even when no one asks?",
      aiHint: "Think about conversations where you light up and could talk for hours",
    },
    {
      id: "values",
      question: "What causes or values are important to you? What change do you want to see in the world?",
      aiHint: "Your business can be a vehicle for creating the impact you care about",
    },
    {
      id: "energy",
      question: "If you had unlimited time and money, what would you spend your days doing?",
      aiHint: 'This reveals what truly energizes you, not what you think you "should" do',
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Business opportunities",
      prompt: "Based on my passions, what business opportunities could I explore?",
    },
    {
      label: "Target audience",
      prompt: "Who shares my passions and would be interested in what I create?",
    },
    {
      label: "Trending topics",
      prompt: "What's trending in my areas of passion? Are there growing markets?",
    },
    {
      label: "Monetize passion",
      prompt: "How can I turn my passions into sustainable income?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-orange-50 border-orange-200">
        <h2 className="text-xl font-semibold mb-3">Welcome to Spark 2: Fire</h2>
        <p className="text-muted-foreground mb-4">
          Your passions are the fuel that will keep your business burning bright, even when things get tough. Let's
          discover what truly energizes you and makes you come alive.
        </p>
        <div className="bg-white p-4 rounded-lg">
          <p className="text-sm font-medium mb-2">Why Passion Matters:</p>
          <p className="text-sm text-muted-foreground">
            Building a business requires sustained effort. When you're passionate about what you do, challenges become
            exciting puzzles rather than exhausting obstacles.
          </p>
        </div>
      </Card>

      {/* Passion Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Your Passions Collection</h3>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a passion and press Enter or click Add..."
            value={currentPassion}
            onChange={(e) => setCurrentPassion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addPassion()}
          />
          <Button onClick={addPassion}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {passions.map((passion) => (
            <Badge key={passion} variant="secondary" className="text-sm py-2 px-3 bg-orange-100">
              {passion}
              <button onClick={() => removePassion(passion)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {passions.length === 0 && (
            <p className="text-sm text-muted-foreground italic">No passions added yet. What lights your fire?</p>
          )}
        </div>
      </Card>

      {/* Reflection Prompts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Deep Dive: Uncover Your True Passions</h3>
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

      {/* AI Assistant */}
      <AIAssistant sparkType="passions" userContext={{ passions, reflections }} promptTemplates={aiPromptTemplates} />

      {/* Summary */}
      <Card className="p-6 bg-orange-50 border-orange-200">
        <h3 className="font-semibold mb-2">Your Passions Summary</h3>
        <p className="text-sm text-muted-foreground">
          You've identified <strong>{passions.length} passions</strong>.
          {passions.length >= 3
            ? " Excellent! These will fuel your entrepreneurial journey."
            : " Try to identify at least 3-5 things that truly energize you."}
        </p>
      </Card>
    </div>
  )
}
