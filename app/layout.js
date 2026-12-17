import './globals.css'

export const metadata = {
  title: 'BIG STYLE FASHION | LITTLE LOOKS',
  description: 'Kids fashion collection page: party dresses, cute sets and everyday looks for kids.',
}
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  )
}
