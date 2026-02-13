import './globals.css'

export const metadata = {
  title: 'RescueReady - Disaster Preparedness Trainer',
  description: 'Scenario-based disaster awareness training system'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white">
        <div className="max-w-3xl mx-auto p-6">
          <h1 className="text-3xl font-bold text-red-500 mb-6">
            🚨 RescueReady
          </h1>
          {children}
        </div>
      </body>
    </html>
  )
}
