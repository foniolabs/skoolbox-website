import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

const description =
  "SkoolBox drafts lesson notes, lesson plans, tests and quizzes on a teacher's own laptop, even without internet. The teacher checks and prints.";

export const metadata: Metadata = {
  metadataBase: new URL("https://skoolbox.xyz"),
  title: "SkoolBox: lesson notes, plans and tests for teachers",
  description,
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "SkoolBox: plan your lessons, keep your evenings",
    description,
    url: "https://skoolbox.xyz",
    siteName: "SkoolBox",
    type: "website",
    images: ["/art/teacher.webp"],
  },
  twitter: { card: "summary", title: "SkoolBox", description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className={`${jakarta.variable} bg-white font-sans text-ink`}>{children}</body>
    </html>
  );
}
