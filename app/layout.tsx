import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MetricMind",
  description: "Agentic Semantic BI Engine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#090E1A] text-white antialiased">
        {children}
      </body>
    </html>
  );
}