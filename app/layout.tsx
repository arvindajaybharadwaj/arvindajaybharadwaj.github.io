import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Arvind Ajay Bharadwaj",
    description: "Arvind Ajay Bharadwaj studies efficient inference, graph machine learning and generative models at PES University, Bengaluru.",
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
