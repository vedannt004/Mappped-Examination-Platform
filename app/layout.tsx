import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Examination Platform | Secure AI Proctored System",
  description: "Secure, AI-proctored online examination system with real-time analytics and classroom management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="font-sans bg-[#fbfcfd] min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
