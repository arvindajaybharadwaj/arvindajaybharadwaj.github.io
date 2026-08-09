"use client";
import "./til.css";
import { PageShell, notes } from "../site";
import Link from "next/link";
export default function Til() {
    return (
        <PageShell>
            <section className="page-head wrap">
                <h1>Today I Learned</h1>
                <p>Snippets from the things I learn</p>
            </section>
            <section className="wrap content-section">
                <div className="til-grid">
                    {notes.map((note) => (
                        <Link className="til-card" href={`/til/${note.slug}`} key={note.slug}>
                            <div className="note-meta">
                                <time>{note.date}</time>
                                <span>{note.time}</span>
                            </div>
                            <h2>{note.title}</h2>
                            <p>{note.body.slice(0, 120)}</p>
                            <b>Read →</b>
                        </Link>
                    ))}
                </div>
            </section>
        </PageShell>
    );
}
