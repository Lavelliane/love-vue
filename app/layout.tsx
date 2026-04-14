import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Lora } from "next/font/google";
import { ThemeLifeProvider } from "@/src/components/ThemeLifeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vuetopia: Longing, in Vue",
  description:
    "Long-distance romance in text: search for her face in the crowd while you learn Vue 3. Choose as him or as her. Your save stays on this device.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${lora.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-[var(--vt-bg)] text-[var(--vt-text)]"
        suppressHydrationWarning
      >
        <ThemeLifeProvider>{children}</ThemeLifeProvider>
      </body>
    </html>
  );
}
