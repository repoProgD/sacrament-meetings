
import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "Sacrament Meetings",
        template: "%s | Sacrament Meetings",
    },
    description: "Manage and view sacrament meeting programs.",
    openGraph: {
        title: "Sacrament Meetings",
        description: "Manage and view sacrament meeting programs.",
        siteName: "Sacrament Meetings",
        type: "website",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <Suspense fallback={<header><h1>Our Ward</h1></header>}>
                    <Header />
                </Suspense>

                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
