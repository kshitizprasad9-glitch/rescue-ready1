"use client"
import { useState } from "react"

const scenario = {
  title: "Earthquake - Office Building",
  description:
    "You are on the 5th floor of an office building. Suddenly the ground starts shaking violently and lights go out.",
  options: [
    {
      text: "Run towards staircase immediately",
      safe: false,
      explanation:
        "Running during shaking increases risk of falling and injury. Staircases are also structurally vulnerable.",
    },
    {
      text: "Take the elevator to exit quickly",
      safe: false,
      explanation:
        "Elevators may malfunction or get stuck during earthquakes. Never use elevators during seismic activity.",
    },
    {
      text: "Drop, cover, and hold under a sturdy desk",
      safe: true,
      explanation:
        "Correct. Drop, Cover, and Hold On protects you from falling objects and structural debris.",
    },
    {
      text: "Stand near glass windows to observe outside",
      safe: false,
      explanation:
        "Glass can shatter and cause serious injury. Stay away from windows and heavy objects.",
    },
  ],
}

export default function Simulation() {
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  function handleChoice(index: number) {
    setSelected(index)

    if (scenario.options[index].safe) {
      setScore(10)
    } else {
      setScore(-5)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">{scenario.title}</h2>
      <p className="mb-6">{scenario.description}</p>

      <div className="space-y-3">
        {scenario.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleChoice(index)}
            className="w-full bg-gray-800 hover:bg-gray-700 p-3 rounded"
          >
            {option.text}
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="mt-6 bg-gray-800 p-4 rounded">
          <p className="mb-2 font-bold">
            Score: {score} {score > 0 ? "🟢 Safe Decision" : "🔴 Risky Decision"}
          </p>
          <p>{scenario.options[selected].explanation}</p>
        </div>
      )}
    </div>
  )
}
