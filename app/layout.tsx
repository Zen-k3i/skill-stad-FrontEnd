import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import StoreProvider from "./StoreProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Skill-Stad — Learn digital skills with structure",
    template: "%s · Skill-Stad",
  },
  description:
    "Structured curricula, skills-aligned assessments, and certificates — for students, educators, and lifelong learners in UX, full-stack, data, security, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="font-sans flex min-h-dvh flex-col">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <StoreProvider>{children}</StoreProvider>
        </div>
      </body>
    </html>
  );
}
