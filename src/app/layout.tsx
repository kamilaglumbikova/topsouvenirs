import type { Metadata } from "next";
import { getDefaultMetadata } from "@/lib/seo";
import { Geist } from "next/font/google";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/layout/page-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
});

export async function generateMetadata(): Promise<Metadata> {
  return getDefaultMetadata();
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body
        className={`${geistSans.variable} ${jakarta.variable} flex min-h-screen flex-col antialiased`}
      >
        <Header />
        <PageShell>{children}</PageShell>
        <Footer />
      </body>
    </html>
  );
}
