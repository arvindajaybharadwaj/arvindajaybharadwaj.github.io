"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { content } from "./content.generated";
export const projects = content.projects;
export type Note = {
    slug: string;
    title: string;
    date: string;
    time: string;
    body: string;
};
export const notes = content.til as readonly Note[];
export function Header({
    light,
    toggle,
}: {
    light: boolean;
    toggle: () => void;
}) {
    return (
        <header className="nav wrap">
            <Link className="wordmark" href="/">
                Arvind Ajay Bharadwaj
            </Link>
            <nav>
                <Link href="/projects">Projects</Link>
                <Link href="/til">TIL</Link>
                <Link href="/art">Art</Link>
            </nav>
            <button
                className="theme-toggle"
                onClick={toggle}
                aria-label={`Switch to ${light ? "dark" : "light"} mode`}
                title={`Switch to ${light ? "dark" : "light"} mode`}
            >
                <span className="theme-icon" aria-hidden="true">
                    {light ? "☾" : "☀︎"}
                </span>
            </button>
        </header>
    );
}
export function Footer() {
    return (
        <footer className="wrap">
            <p>© 2026 Arvind Ajay Bharadwaj</p>
            <a href="#top">Top ↑</a>
        </footer>
    );
}
export function PageShell({ children }: { children: React.ReactNode }) {
    const [light, setLight] = useState(false);
    useEffect(() => {
        const frame = requestAnimationFrame(() =>
            setLight(localStorage.getItem("arvind-theme") === "light"),
        );
        return () => cancelAnimationFrame(frame);
    }, []);
    const toggle = () =>
        setLight((x) => {
            localStorage.setItem("arvind-theme", x ? "dark" : "light");
            return !x;
        });
    return (
        <main className={light ? "site light" : "site"} id="top">
            <Header light={light} toggle={toggle} />
            {children}
            <Footer />
        </main>
    );
}
