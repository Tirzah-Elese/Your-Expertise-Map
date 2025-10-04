"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, TrendingUp, Users, Target, DollarSign, Search, ExternalLink } from "lucide-react"
import { ResearchPromptCard } from "@/components/research-prompt-card"
import { AIConversationGuide } from "@/components/ai-conversation-guide"

export default function AIResearchLabPage() {
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null)

  const copyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt)
    setCopiedPrompt(id)
    setTimeout(() => setCopiedPrompt(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <Search className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">AI Research Lab</h1>
              <p className="text-muted-foreground">Master AI-powered business research and validation</p>
            </div>
          </div>
        </div>

        {/* Introduction Card */}
        <Card className="p-6 mb-8 bg-white/80 backdrop-blur">
          <h2 className="text-xl font-semibold mb-3">Learn to Research Like a Pro</h2>
          <p className="text-muted-foreground mb-4">
            This lab teaches you how to use AI effectively to validate your business ideas, understand your market, and
            make informed decisions. Each section includes detailed prompts you can customize and tips on
            cross-referencing with tools like Google Trends and Consensus.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Market Validation</Badge>
            <Badge variant="secondary">Competitor Analysis</Badge>
            <Badge variant="secondary">Trend Research</Badge>
            <Badge variant="secondary">Target Audience</Badge>
            <Badge variant="secondary">Pricing Strategy</Badge>
          </div>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="conversation" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
            <TabsTrigger value="conversation">AI Basics</TabsTrigger>
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="competitors">Competitors</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="audience">Audience</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
          </TabsList>

          {/* AI Conversation Basics */}
          <TabsContent value="conversation">
            <AIConversationGuide />
          </TabsContent>

          {/* Market Validation */}
          <TabsContent value="market">
            <ResearchPromptCard
              icon={<Target className="w-6 h-6" />}
              title="Market Validation Research"
              description="Validate if there's real demand for your business idea"
              color="blue"
              prompts={[
                {
                  id: "market-1",
                  title: "Initial Market Demand Check",
                  prompt: `I'm considering starting a business in [YOUR NICHE/INDUSTRY]. Based on my Business Spark Discovery, I have skills in [YOUR SKILLS FROM SPARK 1], I'm passionate about [YOUR PASSIONS FROM SPARK 2], and I want to solve [PROBLEM FROM SPARK 3].

Can you help me understand:
1. Is there current demand for solutions in this space?
2. What are the main pain points people are experiencing?
3. How are people currently solving this problem?
4. What gaps exist in current solutions?
5. Are there any emerging trends that make this a good time to enter this market?

Please provide specific examples and data where possible.`,
                  tips: [
                    "Replace the bracketed sections with your actual answers from your Business Spark worksheet",
                    "After getting AI's response, search Google Trends for key terms mentioned",
                    "Look for Reddit threads or forums discussing the problem",
                    "Check if there are existing products/services - competition validates demand",
                  ],
                },
                {
                  id: "market-2",
                  title: "Market Size & Growth Potential",
                  prompt: `Based on my business idea of [DESCRIBE YOUR BUSINESS IDEA IN ONE SENTENCE], help me understand the market opportunity:

1. What is the estimated market size for this type of business?
2. Is this market growing, stable, or declining?
3. What factors are driving growth or decline?
4. Are there specific segments within this market that are underserved?
5. What are the barriers to entry for new businesses in this space?

Please provide data sources or suggest where I can find reliable market research.`,
                  tips: [
                    "Cross-reference AI's estimates with industry reports (many have free summaries)",
                    "Use Google Trends to verify growth trends over the past 5 years",
                    "Search for '[your industry] market size report' for free data",
                    "Check if major companies are investing in this space (signals growth)",
                  ],
                },
              ]}
              onCopy={copyPrompt}
              copiedPrompt={copiedPrompt}
            />
          </TabsContent>

          {/* Competitor Analysis */}
          <TabsContent value="competitors">
            <ResearchPromptCard
              icon={<Users className="w-6 h-6" />}
              title="Competitor Research"
              description="Understand your competition and find your unique angle"
              color="green"
              prompts={[
                {
                  id: "competitor-1",
                  title: "Identify Key Competitors",
                  prompt: `I'm planning to start a business that [DESCRIBE WHAT YOUR BUSINESS DOES]. Help me identify and analyze my competition:

1. Who are the main competitors in this space (both direct and indirect)?
2. What are their key strengths and weaknesses?
3. What do customers love about them?
4. What do customers complain about?
5. What gaps or opportunities do their weaknesses create?
6. Are there any competitors who have recently failed? Why?

For each major competitor, please provide their business model, pricing, and target audience if known.`,
                  tips: [
                    "Visit competitor websites and read their reviews on Trustpilot, G2, or Google",
                    "Join Facebook groups or Reddit communities where customers discuss these products",
                    "Use tools like SimilarWeb (free version) to see competitor traffic",
                    "Look at competitor social media to see what content resonates",
                  ],
                },
                {
                  id: "competitor-2",
                  title: "Differentiation Strategy",
                  prompt: `Based on my competitors [LIST 2-3 MAIN COMPETITORS], and my unique combination of skills [YOUR SKILLS], passions [YOUR PASSIONS], and target problem [YOUR PROBLEM], help me develop a differentiation strategy:

1. What unique value can I offer that competitors don't?
2. How can I position myself differently in the market?
3. What niche or segment could I focus on that's underserved?
4. What would make customers choose me over established competitors?
5. Should I compete on price, quality, service, or something else?

Please suggest 3-5 specific ways I could differentiate my business.`,
                  tips: [
                    "Look for 1-star and 2-star reviews of competitors - these are opportunities",
                    "Consider serving a specific demographic competitors ignore",
                    "Your personal story and values can be a differentiator",
                    "Sometimes 'better service' or 'more personal' beats 'cheaper'",
                  ],
                },
              ]}
              onCopy={copyPrompt}
              copiedPrompt={copiedPrompt}
            />
          </TabsContent>

          {/* Trend Analysis */}
          <TabsContent value="trends">
            <ResearchPromptCard
              icon={<TrendingUp className="w-6 h-6" />}
              title="Trend Analysis"
              description="Identify trends and timing for your business launch"
              color="purple"
              prompts={[
                {
                  id: "trend-1",
                  title: "Current Trends Analysis",
                  prompt: `I'm considering a business in [YOUR INDUSTRY/NICHE]. Help me understand the current trends:

1. What are the top 3-5 trends currently shaping this industry?
2. Which trends are just beginning vs. reaching maturity?
3. Are there any emerging technologies or changes affecting this space?
4. What are industry experts and thought leaders talking about?
5. How might these trends create opportunities for a new business?

Please provide specific examples and timeframes where possible.`,
                  tips: [
                    "Use Google Trends to verify if interest is rising or falling",
                    "Search '[your industry] trends 2025' for recent articles",
                    "Check LinkedIn to see what industry leaders are posting about",
                    "Look at venture capital investments - where is money flowing?",
                  ],
                },
                {
                  id: "trend-2",
                  title: "Future-Proofing Your Business",
                  prompt: `Given my business idea of [YOUR BUSINESS IDEA], help me think about the future:

1. What trends might make this business more valuable in 3-5 years?
2. What threats or disruptions should I be aware of?
3. How might AI, automation, or other technologies impact this business?
4. What adjacent markets or opportunities might emerge?
5. How can I build my business to adapt to future changes?

Please be specific about potential scenarios and how to prepare for them.`,
                  tips: [
                    "Don't just chase trends - look for lasting problems to solve",
                    "Consider how your business could evolve with market changes",
                    "Build skills and systems that are adaptable",
                    "Stay connected to your customers - they'll tell you what's changing",
                  ],
                },
              ]}
              onCopy={copyPrompt}
              copiedPrompt={copiedPrompt}
            />
          </TabsContent>

          {/* Target Audience */}
          <TabsContent value="audience">
            <ResearchPromptCard
              icon={<Users className="w-6 h-6" />}
              title="Target Audience Deep Dive"
              description="Understand exactly who needs your solution"
              color="orange"
              prompts={[
                {
                  id: "audience-1",
                  title: "Define Your Ideal Customer",
                  prompt: `Based on my business idea [YOUR BUSINESS IDEA] that solves [YOUR PROBLEM FROM SPARK 3], help me define my ideal customer:

1. Who experiences this problem most acutely?
2. What are their demographics (age, location, income, occupation)?
3. What are their psychographics (values, interests, lifestyle)?
4. What does a typical day look like for them?
5. Where do they spend time online and offline?
6. What other products/services do they buy?
7. What language and terms do they use when describing this problem?

Please create 2-3 detailed customer personas.`,
                  tips: [
                    "Join online communities where your target audience hangs out",
                    "Read Amazon reviews of related products to understand their language",
                    "Survey or interview 5-10 potential customers if possible",
                    "The more specific you are, the easier marketing becomes",
                  ],
                },
                {
                  id: "audience-2",
                  title: "Customer Pain Points & Desires",
                  prompt: `For my target audience [DESCRIBE YOUR TARGET AUDIENCE], help me understand their deeper motivations:

1. What keeps them up at night related to this problem?
2. What have they already tried that didn't work?
3. What would their ideal solution look like?
4. What objections or concerns might they have about buying?
5. What would success look like for them?
6. What emotional benefits are they really seeking?

Please help me understand both rational and emotional drivers.`,
                  tips: [
                    "People buy based on emotion and justify with logic",
                    "Look for the problem behind the problem",
                    "Read reviews of competing products to see what people really want",
                    "Ask 'why' five times to get to the root motivation",
                  ],
                },
              ]}
              onCopy={copyPrompt}
              copiedPrompt={copiedPrompt}
            />
          </TabsContent>

          {/* Pricing Strategy */}
          <TabsContent value="pricing">
            <ResearchPromptCard
              icon={<DollarSign className="w-6 h-6" />}
              title="Pricing Strategy"
              description="Determine what to charge and how to package your offer"
              color="emerald"
              prompts={[
                {
                  id: "pricing-1",
                  title: "Competitive Pricing Analysis",
                  prompt: `I'm developing pricing for my business [YOUR BUSINESS IDEA]. Help me understand the pricing landscape:

1. What do competitors charge for similar solutions?
2. What pricing models are common in this industry (one-time, subscription, freemium, etc.)?
3. What is the perceived value of solving this problem?
4. What can my target audience [YOUR TARGET AUDIENCE] afford to pay?
5. Should I position as premium, mid-market, or budget?
6. What pricing psychology principles should I consider?

Please suggest 3 different pricing strategies I could test.`,
                  tips: [
                    "Check competitor pricing on their websites or by requesting quotes",
                    "Consider the ROI or value your solution provides",
                    "Test different price points with early customers",
                    "You can always lower prices, but raising them is harder",
                  ],
                },
                {
                  id: "pricing-2",
                  title: "Packaging & Monetization",
                  prompt: `Given my skills [YOUR SKILLS FROM SPARK 1] and the problem I solve [YOUR PROBLEM FROM SPARK 3], help me design my offer:

1. Should I offer different tiers or packages?
2. What features should be in each tier?
3. Should I offer a free trial or freemium version?
4. What upsells or add-ons could I offer?
5. Should I charge per user, per month, per project, or another model?
6. How can I structure pricing to grow with customer success?

Please provide specific package recommendations with pricing ranges.`,
                  tips: [
                    "Most successful businesses have 3 tiers (good, better, best)",
                    "The middle tier should be your main offer",
                    "Make it easy for customers to start small and upgrade",
                    "Consider annual discounts to improve cash flow and retention",
                  ],
                },
              ]}
              onCopy={copyPrompt}
              copiedPrompt={copiedPrompt}
            />
          </TabsContent>
        </Tabs>

        {/* Research Tools Section */}
        <Card className="p-6 mt-8 bg-white/80 backdrop-blur">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <ExternalLink className="w-5 h-5" />
            Recommended Research Tools
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Google Trends</h3>
              <p className="text-sm text-muted-foreground mb-2">
                See if interest in your topic is growing or declining over time
              </p>
              <a
                href="https://trends.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                trends.google.com →
              </a>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Consensus</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Search academic research papers to validate claims with science
              </p>
              <a
                href="https://consensus.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                consensus.app →
              </a>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Reddit</h3>
              <p className="text-sm text-muted-foreground mb-2">Find real conversations about problems in your niche</p>
              <a
                href="https://reddit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                reddit.com →
              </a>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">SimilarWeb</h3>
              <p className="text-sm text-muted-foreground mb-2">Analyze competitor website traffic and audience</p>
              <a
                href="https://similarweb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                similarweb.com →
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
