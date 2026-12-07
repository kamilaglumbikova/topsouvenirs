import type { Metadata } from "next";
import { getDefaultMetadata } from "@/lib/seo";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/layout/page-shell";
import { Providers } from "@/components/providers";

// Inter na text, Plus Jakarta Sans na nadpisy a ceny (podle návrhu designu)
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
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
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-screen flex-col antialiased"
      >
        <Providers>
          <Header />
          <PageShell>{children}</PageShell>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
