"use client";
import { Header, Footer, notes } from "./site";
import { content } from "./content.generated";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
export default function Home() {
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
    const about = content.about[0];
    return (
        <main className={light ? "site light" : "site"} id="top">
            <div className="stars" aria-hidden="true">
                {Array.from({ length: 48 }, (_, i) => (
                    <i key={i} style={{ "--star": i } as CSSProperties} />
                ))}
            </div>
            <Header light={light} toggle={toggle} />
            <section className="hero wrap" id="about">
                <div className="hero-copy">
                    {/* <p className="section-label">About</p> */}
                    <h1>{about.title}</h1>
                    <p className="intro">{about.body}</p>
                    <div className="links">
                        <a href="https://github.com/arvindajaybharadwaj">GitHub ↗</a>
                        <a href="https://linkedin.com/in/arvind-ajay-bharadwaj">
                            LinkedIn ↗
                        </a>
                        <a href="/arvind-resume-july-updated.pdf">Resume ↗</a>
                    </div>
                </div>
                <img
                    className="hero-photo"
                    src="/arvind.jpg"
                    alt="Arvind Ajay Bharadwaj"
                    width={848}
                    height={1255}
                />
            </section>
            <section className="wrap content-section">
                <p className="section-label">News</p>
                <div className="news">
                    {content.news.slice(0, 5).map((item) => (
                        <article key={item.body}>
                            <time>{item.date}</time>
                            <p>{item.body.replaceAll("**", "")}</p>
                        </article>
                    ))}
                </div>
            </section>
            <List title="Experience" items={content.experience} />
            <List title="Achievements" items={content.achievements} />
            <section className="wrap content-section">
                <div className="title-row">
                    <p className="section-label">Today I Learned</p>
                    <Link href="/til">All notes →</Link>
                </div>
                <div className="notes">
                    {notes.slice(0, 3).map((note) => (
                        <article className="note" key={note.title}>
                            <div className="note-meta">
                                <time>{note.date}</time>
                                <span>{note.time}</span>
                            </div>
                            <h2>{note.title}</h2>
                            <p>{note.body}</p>
                        </article>
                    ))}
                </div>
            </section>
            <Footer />
        </main>
    );
}
function List({
    title,
    items,
}: {
    title: string;
    items: readonly { title?: string; date?: string; body: string }[];
}) {
    return (
        <section className="wrap content-section">
            <p className="section-label">{title}</p>
            <div className="vertical-list">
                {items.map((item) => (
                    <div key={item.title || item.body}>
                        {item.date && <time>{item.date}</time>}
                        <h2>{item.title}</h2>
                        <p>{item.body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
