"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkThreeProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkThree({ data, onSave }: SparkThreeProps) {
  const [problems, setProblems] = useState<string[]>(data?.problems || [])
  const [currentProblem, setCurrentProblem] = useState("")
  const [reflections, setReflections] = useState({
    frustrations: data?.reflections?.frustrations || "",
    helping: data?.reflections?.helping || "",
    community: data?.reflections?.community || "",
    solution: data?.reflections?.solution || "",
  })

  useEffect(() => {
    onSave({ problems, reflections })
  }, [problems, reflections])

  const addProblem = () => {
    if (currentProblem.trim() && !problems.includes(currentProblem.trim())) {
      setProblems([...problems, currentProblem.trim()])
      setCurrentProblem("")
    }
  }

  const removeProblem = (problem: string) => {
    setProblems(problems.filter((p) => p !== problem))
  }

  const prompts = [
    {
      id: "frustrations",
      question: "What frustrations or challenges do you experience regularly?",
      aiHint:
        'Your own pain points are often shared by thousands of others. What makes you think "there has to be a better way"?',
    },
    {
      id: "helping",
      question: "What problems do people come to you for help with?",
      aiHint: "When friends, family, or classmates ask for your advice or assistance, what are they struggling with?",
    },
    {
      id: "community",
      question: "What problems do you see in your community, school, or online spaces?",
      aiHint: "Look around - what inefficiencies, gaps, or needs do you notice that others might overlook?",
    },
    {
      id: "solution",
      question: "If you could wave a magic wand and fix one problem in the world, what would it be?",
      aiHint:
        "Big problems can be solved with small steps. Your business doesn't have to solve everything - just make progress on something that matters.",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Who has these problems?",
      prompt: "Who else experiences these problems? Help me identify my target market.",
    },
    {
      label: "Market gaps",
      prompt: "What are the current solutions to these problems? Where are the gaps?",
    },
    {
      label: "Validate demand",
      prompt: "Is there real market demand for solutions to these problems?",
    },
    {
      label: "Innovative solutions",
      prompt: "What innovative approaches could I take to solve these problems?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-yellow-50 border-yellow-200">
        <h2 className="text-xl font-semibold mb-3">Welcome to Spark 3: Lightbulb</h2>
        <p className="text-muted-foreground mb-4">
          Every successful business solves a problem. The best businesses solve problems that the founder deeply
          understands and cares about. Let's identify problems you're uniquely positioned to solve.
        </p>
        <div className="bg-white p-4 rounded-lg">
          <p className="text-sm font-medium mb-2">The Problem-Solution Connection:</p>
          <p className="text-sm text-muted-foreground">
            You don't need to invent something completely new. Often, the best businesses take existing solutions and
            make them better, faster, cheaper, or more accessible to a specific group.
          </p>
        </div>
      </Card>

      {/* Problem Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Problems You Can Solve</h3>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a problem and press Enter or click Add..."
            value={currentProblem}
            onChange={(e) => setCurrentProblem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addProblem()}
          />
          <Button onClick={addProblem}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {problems.map((problem) => (
            <Badge key={problem} variant="secondary" className="text-sm py-2 px-3 bg-yellow-100">
              {problem}
              <button onClick={() => removeProblem(problem)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {problems.length === 0 && (
            <p className="text-sm text-muted-foreground italic">
              No problems added yet. What challenges do you see around you?
            </p>
          )}
        </div>
      </Card>

      <AIAssistant sparkType="problems" userContext={{ problems, reflections }} promptTemplates={aiPromptTemplates} />

      {/* Reflection Prompts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Deep Dive: Identify Meaningful Problems</h3>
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
      <Card className="p-6 bg-yellow-50 border-yellow-200">
        <h3 className="font-semibold mb-2">Your Problems Summary</h3>
        <p className="text-sm text-muted-foreground">
          You've identified <strong>{problems.length} problems</strong>.
          {problems.length >= 3
            ? " Great! Now you have real-world challenges to address with your business."
            : " Try to identify at least 3-5 problems you could potentially solve."}
        </p>
      </Card>
    </div>
  )
}
