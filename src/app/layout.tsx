import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GroqCloud Clone",
  description: "A simple Groq AI chat app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
