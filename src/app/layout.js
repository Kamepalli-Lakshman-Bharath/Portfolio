import {
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL("https://lakshman-bharath.vercel.app"),
  title: "Lakshman Bharath K — Team Lead & Full Stack Engineer (MERN & Python)",
  description:
    "Portfolio of Lakshman Bharath K — Full Stack Engineer & Team Lead specializing in MERN Stack (React, Next.js, Node.js, Express, MongoDB), Python (Django, DRF, Celery, Redis), and AWS cloud architectures.",
  keywords: [
    "Lakshman Bharath K",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Python Full Stack",
    "Django REST Framework",
    "Next.js",
    "React",
    "AWS",
    "Portfolio",
  ],
  authors: [{ name: "Lakshman Bharath K" }],
  openGraph: {
    title: "Lakshman Bharath K — Full Stack Engineer (MERN & Python)",
    description:
      "4 years building scalable MERN, Next.js, Node.js, Python, and AI-powered cloud applications.",
    url: "https://lakshman-bharath.vercel.app",
    siteName: "Lakshman Bharath K",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [{ url: "/favicon.png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
