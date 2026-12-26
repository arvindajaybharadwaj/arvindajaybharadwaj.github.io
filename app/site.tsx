"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export function Header({
    light,
    toggle,
}: {
    light: boolean;
    toggle: () => void;
}) {
    return (
        <header className="nav wrap">
            <Link className="wordmark" href="/" aria-label="Arvind Ajay Bharadwaj home">
                Arvind Ajay Bharadwaj
            </Link>
            <nav>
                <Link href="/#publications">Publications</Link>
                <Link href="/projects">Projects</Link>
                <Link href="/art">Art</Link>
            </nav>
            <button
                className="theme-toggle"
                onClick={toggle}
                aria-label={`Switch to ${light ? "dark" : "light"} mode`}
                title={`Switch to ${light ? "dark" : "light"} mode`}
            >
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    {light ? (
                        <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
                    ) : (
                        <>
                            <circle cx="12" cy="12" r="4.25" />
                            <path d="M12 1.5V4 M12 20v2.5 M1.5 12H4 M20 12h2.5
                                M4.5 4.5l1.8 1.8 M17.7 17.7l1.8 1.8
                                M4.5 19.5l1.8-1.8 M17.7 6.3l1.8-1.8" />
                        </>
                    )}
                </svg>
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
