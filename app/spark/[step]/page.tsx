import { SparkJourney } from "@/components/spark-journey"

export default function SparkPage({ params }: { params: { step: string } }) {
  const step = Number.parseInt(params.step)

  return <SparkJourney currentStep={step} />
}
