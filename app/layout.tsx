import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Arvind Ajay Bharadwaj",
    description: "Research, projects, blogs, and art by Arvind Ajay Bharadwaj.",
    icons: {
        icon: "/favicon.svg",
        shortcut: "/favicon.svg",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
