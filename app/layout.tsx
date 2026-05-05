import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "GitHub Changelog Autowriter — AI-generated changelogs from commits",
  description: "Automatically generate user-friendly changelogs from GitHub commits and PR descriptions using AI. Built for open source maintainers, product teams, and indie developers."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="39fa26ef-21ab-492b-acb8-ae10bb8765e4"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
