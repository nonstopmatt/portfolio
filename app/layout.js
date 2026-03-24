import './globals.css'

export const metadata = {
  title: 'Matthew Smith — Social Media Strategist & Content Producer',
  description: 'Portfolio of Matthew Smith, Social Media Strategist & Content Producer.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0f0f0f] text-white font-sans">
        {children}
      </body>
    </html>
  )
}
