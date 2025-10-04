"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, CheckCircle2, XCircle, Sparkles } from "lucide-react"

export function AIConversationGuide() {
  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2">How to Have Great AI Conversations</h2>
            <p className="text-muted-foreground">Learn the fundamentals of effective AI prompting and research</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* The 5 Principles */}
          <div className="bg-white rounded-lg p-5 border">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              The 5 Principles of Effective AI Prompting
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-1">1. Be Specific</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  The more context and detail you provide, the better the response. Include your specific situation,
                  goals, and constraints.
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-red-50 border border-red-200 rounded p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-semibold text-red-900">Vague</span>
                    </div>
                    <p className="text-sm text-red-900">"Help me start a business"</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-900">Specific</span>
                    </div>
                    <p className="text-sm text-green-900">
                      "I'm a graphic designer who wants to help small restaurants create better menus. What market
                      research should I do first?"
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1">2. Ask Follow-Up Questions</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Don't stop at the first response. Dig deeper, ask for examples, request clarification, or explore
                  alternatives.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded p-3">
                  <p className="text-sm text-blue-900 mb-2">
                    <strong>Good follow-ups:</strong>
                  </p>
                  <ul className="text-sm text-blue-900 space-y-1 ml-4">
                    <li>• "Can you give me 3 specific examples of that?"</li>
                    <li>• "What would that look like for my specific situation?"</li>
                    <li>• "What are the potential downsides of that approach?"</li>
                    <li>• "How would I actually implement that step-by-step?"</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1">3. Verify with External Sources</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  AI can be wrong or outdated. Always cross-reference important claims with Google Trends, industry
                  reports, or real customer conversations.
                </p>
                <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                  <p className="text-sm text-yellow-900">
                    <strong>Verification checklist:</strong> Search Google Trends for mentioned trends • Look for recent
                    articles or reports • Check Reddit/forums for real discussions • Talk to potential customers
                    directly
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1">4. Use Your Worksheet Data</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Reference your Business Spark discoveries in your prompts. The AI can give much better advice when it
                  knows your specific skills, passions, and target problems.
                </p>
                <div className="bg-purple-50 border border-purple-200 rounded p-3">
                  <p className="text-sm text-purple-900">
                    <strong>Template:</strong> "Based on my skills in [Spark 1], my passion for [Spark 2], and the
                    problem of [Spark 3], help me..."
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1">5. Think Critically</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  AI is a tool to enhance your thinking, not replace it. Question assumptions, consider your unique
                  context, and trust your judgment.
                </p>
                <div className="bg-gray-50 border border-gray-200 rounded p-3">
                  <p className="text-sm text-gray-900">
                    <strong>Ask yourself:</strong> Does this make sense for my situation? • What does this assume about
                    my market? • What's missing from this advice? • How does this align with what I'm hearing from real
                    people?
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Conversation Flow */}
          <div className="bg-white rounded-lg p-5 border">
            <h3 className="font-semibold text-lg mb-4">Example Research Conversation Flow</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <Badge className="flex-shrink-0">Step 1</Badge>
                <div>
                  <p className="text-sm font-semibold mb-1">Start with a detailed prompt</p>
                  <p className="text-sm text-muted-foreground">
                    Use one of the templates from the other tabs, filling in your specific details
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Badge className="flex-shrink-0">Step 2</Badge>
                <div>
                  <p className="text-sm font-semibold mb-1">Review the response critically</p>
                  <p className="text-sm text-muted-foreground">
                    What's useful? What needs clarification? What seems off?
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Badge className="flex-shrink-0">Step 3</Badge>
                <div>
                  <p className="text-sm font-semibold mb-1">Ask follow-up questions</p>
                  <p className="text-sm text-muted-foreground">
                    "Can you elaborate on point #3?" or "What data supports that claim?"
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Badge className="flex-shrink-0">Step 4</Badge>
                <div>
                  <p className="text-sm font-semibold mb-1">Verify key claims</p>
                  <p className="text-sm text-muted-foreground">
                    Use Google Trends, Consensus, or other tools to check important facts
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Badge className="flex-shrink-0">Step 5</Badge>
                <div>
                  <p className="text-sm font-semibold mb-1">Document your findings</p>
                  <p className="text-sm text-muted-foreground">Add insights back to your Business Spark worksheet</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pro Tips */}
          <div className="bg-white rounded-lg p-5 border">
            <h3 className="font-semibold text-lg mb-4">Pro Tips for Better Research</h3>
            <ul className="space-y-2">
              <li className="flex gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>Save your best prompts and responses for future reference</span>
              </li>
              <li className="flex gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>
                  Compare responses from multiple AI tools (ChatGPT, Claude, Perplexity) for important decisions
                </span>
              </li>
              <li className="flex gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>Use AI to generate questions, then ask real people those questions</span>
              </li>
              <li className="flex gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>When researching competitors, ask AI to role-play as a customer comparing options</span>
              </li>
              <li className="flex gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span>Use AI to help you interpret data from Google Trends or other tools</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}
