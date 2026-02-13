"use client"
import { useState } from "react"

const items = [
  "Drinking Water (3 days supply)",
  "First Aid Kit",
  "Flashlight",
  "Power Bank",
  "Emergency Contact List",
  "Battery Radio",
]

export default function Checklist() {
  const [checked, setChecked] = useState<string[]>([])

  function toggle(item: string) {
    setChecked((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    )
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Emergency Kit Checklist</h2>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item}
            onClick={() => toggle(item)}
            className={`p-3 rounded cursor-pointer ${
              checked.includes(item)
                ? "bg-green-600"
                : "bg-gray-800"
            }`}
          >
            {item}
          </div>
        ))}
      </div>

      <p className="mt-6">
        Preparedness Level: {checked.length}/{items.length}
      </p>
    </div>
  )
}
