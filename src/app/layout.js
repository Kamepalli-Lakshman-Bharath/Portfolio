import './globals.css'

export const metadata = {
  title: 'Lakshman Bharath K — Full Stack Engineer',
  description: 'Portfolio of Lakshman Bharath K — Full Stack Software Engineer specializing in Python Full Stack (Django, DRF) and MERN Stack (React, Next.js, Node.js, Express, MongoDB).',
  keywords: [
    'Lakshman Bharath',
    'Full Stack Developer',
    'Python Full Stack',
    'Django Developer',
    'Django REST Framework',
    'MERN Stack',
    'React Developer',
    'Next.js',
    'Portfolio'
  ],
  authors: [{ name: 'Lakshman Bharath K' }],
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' }
    ],
    apple: [{ url: '/favicon.png' }]
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
