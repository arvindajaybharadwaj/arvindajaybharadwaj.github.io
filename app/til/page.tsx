"use client";
import "./til.css";
import {PageShell,notes} from "../site";
export default function Til(){return <PageShell><section className="page-head wrap"><p className="section-label">Today I Learned</p><h1>Today I Learned</h1><p>Short notes from current reading, experiments, and projects.</p></section><section className="wrap content-section"><div className="til-grid">{notes.map(note=><a className="til-card" href={`/til/${note.slug}`} key={note.slug}><div className="note-meta"><time>{note.date}</time><span>{note.time}</span></div><h2>{note.title}</h2><p>{note.summary||note.body.slice(0,120)}</p><b>Read →</b></a>)}</div></section></PageShell>}
