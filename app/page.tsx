import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Sprout, Flame, Lightbulb, DollarSign, Microscope } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h1 className="text-5xl font-bold text-balance">YourExpertise Map - Monetize You</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover your unique business idea by exploring your skills, passions, and the problems you can solve
          </p>
        </div>

        {/* Journey Overview */}
        <Card className="p-8 mb-12 bg-white/80 backdrop-blur">
          <h2 className="text-2xl font-semibold mb-6">Your Discovery Journey</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-green-50">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
                <Sprout className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Spark 1: Planting</h3>
              <p className="text-sm text-muted-foreground">Skills You're Growing</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-orange-50">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-3">
                <Flame className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Spark 2: Fire</h3>
              <p className="text-sm text-muted-foreground">Passions That Energize You</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-yellow-50">
              <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mb-3">
                <Lightbulb className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Spark 3: Lightbulb</h3>
              <p className="text-sm text-muted-foreground">Problems You Can Solve</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-blue-50">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Spark 4: Coin</h3>
              <p className="text-sm text-muted-foreground">Things People Will Pay For</p>
            </div>
          </div>
        </Card>

        <Card className="p-8 mb-12 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <Microscope className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-2">AI Research Lab</h2>
              <p className="text-muted-foreground mb-4">
                Learn how to use AI to validate your business idea, research your market, and make data-driven
                decisions. Get detailed prompts and learn to use tools like Google Trends and Consensus.
              </p>
              <Link href="/ai-research-lab">
                <Button variant="outline" className="bg-white">
                  Explore AI Research Tools
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Link href="/spark/1">
            <Button size="lg" className="text-lg px-8 py-6">
              Start Your Discovery Journey
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground mt-4">
            Takes about 30-45 minutes • Your progress is automatically saved
          </p>
        </div>
      </div>
    </div>
  )
}
