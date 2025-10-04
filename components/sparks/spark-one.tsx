"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkOneProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkOne({ data, onSave }: SparkOneProps) {
  const [skills, setSkills] = useState<string[]>(data?.skills || [])
  const [currentSkill, setCurrentSkill] = useState("")
  const [reflections, setReflections] = useState({
    natural: data?.reflections?.natural || "",
    learning: data?.reflections?.learning || "",
    proud: data?.reflections?.proud || "",
    combine: data?.reflections?.combine || "",
  })

  useEffect(() => {
    onSave({ skills, reflections })
  }, [skills, reflections])

  const addSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()])
      setCurrentSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill))
  }

  const prompts = [
    {
      id: "natural",
      question: "What comes naturally to you that others find difficult?",
      aiHint: 'Think about tasks where people often ask for your help or say "you make that look easy"',
    },
    {
      id: "learning",
      question: "What skills are you currently developing or excited to learn?",
      aiHint: "Consider courses you're taking, hobbies you're pursuing, or abilities you're practicing",
    },
    {
      id: "proud",
      question: "What accomplishments are you most proud of? What skills did they require?",
      aiHint: "Break down your achievements - what specific abilities made them possible?",
    },
    {
      id: "combine",
      question: "How could you combine 2-3 of your skills in a unique way?",
      aiHint:
        "Unique combinations create competitive advantages. Example: Design + Coding + Teaching = Creating coding tutorials with beautiful visuals",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Identify my superpowers",
      prompt: "Based on my skills and reflections, what are my unique superpowers that could be valuable in business?",
    },
    {
      label: "Who needs my skills?",
      prompt: "Who would be looking for someone with my specific combination of skills? What industries or markets?",
    },
    {
      label: "Market demand",
      prompt: "What's the current market demand for my skills? Are there trending opportunities?",
    },
    {
      label: "Skill combinations",
      prompt: "How could I combine my skills in a unique way that creates competitive advantage?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-green-50 border-green-200">
        <h2 className="text-xl font-semibold mb-3">Welcome to Spark 1: Planting</h2>
        <p className="text-muted-foreground mb-4">
          Your skills are like seeds - some have already sprouted, others are just beginning to grow. Let's identify all
          the abilities you have or are developing that could become the foundation of your business.
        </p>
        <div className="bg-white p-4 rounded-lg">
          <p className="text-sm font-medium mb-2">Quick Skill Brainstorm:</p>
          <p className="text-sm text-muted-foreground">
            Add skills as they come to mind. Think broadly: technical skills, creative abilities, people skills,
            knowledge areas, and even skills you're just starting to learn.
          </p>
        </div>
      </Card>

      {/* Skill Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Your Skills Collection</h3>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a skill and press Enter or click Add..."
            value={currentSkill}
            onChange={(e) => setCurrentSkill(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSkill()}
          />
          <Button onClick={addSkill}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-sm py-2 px-3">
              {skill}
              <button onClick={() => removeSkill(skill)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {skills.length === 0 && (
            <p className="text-sm text-muted-foreground italic">
              No skills added yet. Start by adding your first skill above.
            </p>
          )}
        </div>
      </Card>

      {/* Reflection Prompts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Deep Dive: Discover Hidden Skills</h3>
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

      <AIAssistant sparkType="skills" userContext={{ skills, reflections }} promptTemplates={aiPromptTemplates} />

      {/* Summary */}
      <Card className="p-6 bg-green-50 border-green-200">
        <h3 className="font-semibold mb-2">Your Skills Summary</h3>
        <p className="text-sm text-muted-foreground">
          You've identified <strong>{skills.length} skills</strong>.
          {skills.length >= 5
            ? " Great work! You have a strong foundation to build from."
            : " Try to identify at least 5-7 skills to give yourself more options."}
        </p>
      </Card>
    </div>
  )
}
