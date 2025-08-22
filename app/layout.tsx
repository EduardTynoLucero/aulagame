import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { GameProvider } from "@/contexts/game-context"

export const metadata: Metadata = {
  title: "El Misterio del Aula 404 - Escape Room Digital",
  description:
    "Un juego de escape room digital lleno de acertijos de lógica, matemáticas y observación. ¿Podrás resolver todos los misterios y escapar del Aula 404?",
  keywords: "juego, escape room, acertijos, lógica, matemáticas, puzzle, misterio, educativo",
  authors: [{ name: "Aula 404 Game Studio" }],
  creator: "v0.app",
  publisher: "Vercel",
  robots: "index, follow",
  openGraph: {
    title: "El Misterio del Aula 404",
    description: "Resuelve acertijos y escapa del aula misteriosa en este emocionante juego digital",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Misterio del Aula 404",
    description: "Un desafiante juego de escape room digital",
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#1e1b4b",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="font-sans">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' fontSize='90'>🏫</text></svg>"
        />
      </head>
      <body className="antialiased">
        <GameProvider>{children}</GameProvider>
      </body>
    </html>
  )
}
