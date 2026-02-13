import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-4">
      <Link href="/simulate" className="block bg-red-600 p-4 rounded-lg text-center">
        Start Disaster Simulation
      </Link>

      <Link href="/ai-coach" className="block bg-blue-600 p-4 rounded-lg text-center">
        AI Emergency Coach
      </Link>

      <Link href="/checklist" className="block bg-green-600 p-4 rounded-lg text-center">
        Emergency Kit Checklist
      </Link>
    </div>
  )
}
