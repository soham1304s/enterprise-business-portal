import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ChatWidget } from "@/components/chat/ChatWidget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Business Services Portal | HR, Finance, CRM & Marketing",
  description: "The ultimate enterprise platform to manage your business ecosystem. From HR and Recruitment to Finance, CRM, and AI Automation.",
  keywords: ["business portal", "saas", "crm", "hr management", "invoicing", "ai chatbot"],
  openGraph: {
    title: "Business Services Portal",
    description: "Enterprise solutions for your business",
    url: "https://business-services-portal.com",
    siteName: "Business Services Portal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Services Portal",
    description: "The ultimate enterprise platform to manage your business ecosystem.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
