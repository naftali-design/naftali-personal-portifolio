import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";
import { Toaster } from "@/components/ui/toaster";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://naftalimaina.dev"),
  title: {
    default: "Naftali Maina Mitiini | Cloud Computing & Cybersecurity Professional",
    template: "%s | Naftali Maina",
  },
  description:
    "Naftali Maina Mitiini — Cloud Computing & Cybersecurity Professional, Full-Stack Developer, and ICT Expert. Building secure, scalable and meaningful digital solutions. Explore projects in cloud security, web development, and healthcare IT research.",
  keywords: [
    "Naftali Maina",
    "Naftali Maina Mitiini",
    "Cloud Computing Kenya",
    "Cybersecurity Kenya",
    "Web Developer Kenya",
    "ICT Professional Kenya",
    "Software Developer Kenya",
    "Cloud Security",
    "Full Stack Developer",
    "DevSecOps",
    "Machakos University",
    "ICT Authority Kenya",
  ],
  authors: [{ name: "Naftali Maina Mitiini", url: "https://naftalimaina.dev" }],
  creator: "Naftali Maina Mitiini",
  openGraph: {
    title: "Naftali Maina Mitiini | Cloud Computing & Cybersecurity Professional",
    description:
      "Cloud Computing & Cybersecurity Professional | Full-Stack Developer | ICT Expert. Building secure, scalable and meaningful digital solutions.",
    type: "website",
    url: "https://naftalimaina.dev",
    siteName: "Naftali Maina",
    locale: "en_KE",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Naftali Maina Mitiini - Cloud Computing & Cybersecurity Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naftali Maina Mitiini | Cloud Computing & Cybersecurity Professional",
    description:
      "Cloud Computing & Cybersecurity Professional | Full-Stack Developer | ICT Expert. Building secure, scalable and meaningful digital solutions.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ToastProvider>
            <Suspense fallback={null}>
              {children}
              <Toaster />
            </Suspense>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
