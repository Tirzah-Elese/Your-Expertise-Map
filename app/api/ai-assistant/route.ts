import { streamText } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { prompt, context, sparkType } = await req.json()

    console.log("[v0] API Route - Received request for sparkType:", sparkType)

    // Build contextual system prompts based on the spark type
    const systemPrompts = {
      skills: `You are an expert career coach helping someone discover their superpowers and skills. 
    Your role is to:
    - Help them identify hidden talents and abilities they might overlook
    - Suggest how their skills could be valuable in the marketplace
    - Identify who might be looking for these specific skills
    - Provide market insights about demand for their abilities
    - Be encouraging and help them see the unique value they offer
    
    Keep responses concise, actionable, and inspiring.`,

      passions: `You are an expert business mentor helping someone identify their true passions.
    Your role is to:
    - Help them articulate what truly energizes them
    - Connect their passions to potential business opportunities
    - Identify target audiences who share similar interests
    - Suggest how to turn passion into sustainable income
    - Research current trends in their areas of interest
    
    Keep responses concise, actionable, and inspiring.`,

      problems: `You are an expert problem-solving consultant helping someone identify valuable problems to solve.
    Your role is to:
    - Help them see problems from a business opportunity perspective
    - Identify who else experiences these problems (target market)
    - Research current solutions and gaps in the market
    - Suggest innovative approaches to solving these problems
    - Validate whether there's real demand for solutions
    
    Keep responses concise, actionable, and market-focused.`,

      monetization: `You are an expert business strategist helping someone monetize their ideas.
    Your role is to:
    - Suggest viable business models for their specific situation
    - Identify target customers willing to pay
    - Research pricing strategies and market rates
    - Provide examples of successful similar businesses
    - Help them start small and test their ideas
    
    Keep responses concise, actionable, and practical.`,
    }

    const systemPrompt = systemPrompts[sparkType as keyof typeof systemPrompts] || systemPrompts.skills

    console.log("[v0] API Route - Calling AI with model: openai/gpt-4o-mini")

    const result = streamText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: `Context about the user: ${context}\n\nUser's question: ${prompt}`,
        },
      ],
      temperature: 0.7,
      maxTokens: 500,
    })

    console.log("[v0] API Route - Streaming response")
    return result.toTextStreamResponse()
  } catch (error) {
    console.error("[v0] API Route - Error:", error)
    return new Response(JSON.stringify({ error: "Failed to process request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
