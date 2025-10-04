"use client"

import type { ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, CheckCircle2, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

interface PromptDetail {
  id: string
  title: string
  prompt: string
  tips: string[]
}

interface ResearchPromptCardProps {
  icon: ReactNode
  title: string
  description: string
  color: "blue" | "green" | "purple" | "orange" | "emerald"
  prompts: PromptDetail[]
  onCopy: (prompt: string, id: string) => void
  copiedPrompt: string | null
}

const colorClasses = {
  blue: "bg-blue-50 border-blue-200",
  green: "bg-green-50 border-green-200",
  purple: "bg-purple-50 border-purple-200",
  orange: "bg-orange-50 border-orange-200",
  emerald: "bg-emerald-50 border-emerald-200",
}

const iconColorClasses = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  purple: "bg-purple-100 text-purple-600",
  orange: "bg-orange-100 text-orange-600",
  emerald: "bg-emerald-100 text-emerald-600",
}

export function ResearchPromptCard({
  icon,
  title,
  description,
  color,
  prompts,
  onCopy,
  copiedPrompt,
}: ResearchPromptCardProps) {
  return (
    <Card className={cn("p-6 border-2", colorClasses[color])}>
      <div className="flex items-start gap-4 mb-6">
        <div
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0",
            iconColorClasses[color],
          )}
        >
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-2">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="space-y-6">
        {prompts.map((promptDetail) => (
          <div key={promptDetail.id} className="bg-white rounded-lg p-5 border">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-lg">{promptDetail.title}</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onCopy(promptDetail.prompt, promptDetail.id)}
                className="flex-shrink-0"
              >
                {copiedPrompt === promptDetail.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Prompt
                  </>
                )}
              </Button>
            </div>

            <div className="bg-gray-50 rounded p-4 mb-4 font-mono text-sm whitespace-pre-wrap">
              {promptDetail.prompt}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <Lightbulb className="w-4 h-4" />
                Research Tips:
              </div>
              <ul className="space-y-1 ml-6">
                {promptDetail.tips.map((tip, index) => (
                  <li key={index} className="text-sm text-muted-foreground list-disc">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
