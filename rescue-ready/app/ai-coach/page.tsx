"use client"
import { useState } from "react"

export default function AICoach() {
  const [question, setQuestion] = useState("")
  const [response, setResponse] = useState("")

  function getResponse(input: string) {
    const q = input.toLowerCase()

    if (q.includes("earthquake")) {
      return "During an earthquake: Drop, Cover, and Hold On. Stay away from glass and elevators."
    }

    if (q.includes("fire")) {
      return "During a fire: Stay low to avoid smoke, use stairs not elevators, and call emergency services."
    }

    if (q.includes("flood")) {
      return "During a flood: Move to higher ground immediately. Avoid walking or driving through flood water."
    }

    if (q.includes("cyclone") || q.includes("storm")) {
      return "During a cyclone: Stay indoors, away from windows, and follow official emergency updates."
    }

    return "Stay calm. Follow official government emergency guidelines and prioritize safety."
  }

  function handleAsk() {
    setResponse(getResponse(question))
  }

  return (
    <div>
      <textarea
        className="w-full p-3 bg-gray-800 rounded mb-4"
        placeholder="Ask about earthquake, fire, flood..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={handleAsk} className="bg-blue-600 px-4 py-2 rounded">
        Ask Guide
      </button>

      {response && (
        <div className="mt-6 bg-gray-800 p-4 rounded">
          {response}
        </div>
      )}
    </div>
  )
}
