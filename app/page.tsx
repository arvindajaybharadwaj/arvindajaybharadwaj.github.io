"use client";

import { useEffect, useState, type CSSProperties } from "react";

const projects = [
  { title: "SpladeX", tag: "semantic search · 2026", description: "Inference-free semantic search for Sphinx documentation. Sparse document expansion at build time, fast inverted-index retrieval in the browser.", href: "https://github.com/arvindajaybharadwaj" },
  { title: "HG-GPM for intrusion detection", tag: "research · ongoing", description: "Interpretable heterogeneous graph pattern machines for learning from system-event provenance graphs beyond standard message-passing GNNs.", href: "https://github.com/arvindajaybharadwaj" },
  { title: "Neural machine translation", tag: "pytorch · nlp", description: "English-to-French translation with an encoder-decoder GRU model, Europarl data, and experiments on teacher forcing for long sequences.", href: "https://github.com/arvindajaybharadwaj" },
  { title: "Facial expression recognition", tag: "computer vision · pytorch", description: "Fine-tuned ResNet-18 on FER-2013 with augmentation and regularization, with per-class analysis to understand failure modes.", href: "https://github.com/arvindajaybharadwaj" },
  { title: "Superpixel segmentation system", tag: "computer vision · flask", description: "A from-scratch SLIC implementation using Lab color space, paired with a small interface for tuning and visualizing cluster structure.", href: "https://github.com/arvindajaybharadwaj" },
  { title: "Posit arithmetic modules", tag: "hardware · pyrtl", description: "Bit-level Posit add, multiply, and matrix-multiply units for ML-oriented numerical computing, with simulation-based validation.", href: "https://github.com/arvindajaybharadwaj" },
];
const notes = [
  { title: "Sparse retrieval", description: "Build-time document expansion and browser-side search.", date: "Jul 2026", time: "4 min" },
  { title: "Provenance graphs", description: "Notes from research on system-event graphs.", date: "Jun 2026", time: "5 min" },
  { title: "Small models", description: "Distillation, pruning, and latency.", date: "May 2026", time: "3 min" },
];

export default function Home() {
  const [light, setLight] = useState(false); const [loaded, setLoaded] = useState(false);
  useEffect(() => { if (localStorage.getItem("arvind-theme") === "light") setLight(true); const timer = window.setTimeout(() => setLoaded(true), 650); return () => window.clearTimeout(timer); }, []);
  function toggleTheme() { setLight(current => { localStorage.setItem("arvind-theme", current ? "dark" : "light"); return !current; }); }
  return <main className={light ? "site light" : "site"}>
    <div className={loaded ? "boot done" : "boot"} aria-hidden="true"><div className="pixel-field">{Array.from({ length: 25 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div><p><span>&gt;_</span></p></div>
    <header className="nav wrap"><a className="wordmark" href="#about">arvind<span>.dev</span></a><nav aria-label="Primary navigation"><a href="#projects">projects</a><a href="#til">til</a><a href="#art">art</a></nav><button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">{light ? "◐ dark" : "◑ light"}</button></header>
    <section id="about" className="hero wrap"><div><p className="eyebrow">about</p><h1>Arvind Ajay Bharadwaj</h1><p className="intro">Computer science student and researcher in Bengaluru. I work on machine learning, information retrieval, and graph-based security.</p><div className="links"><a href="https://github.com/arvindajaybharadwaj" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/arvind-ajay-bharadwaj" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/arvind-resume-july-updated.pdf" target="_blank">Résumé ↗</a></div></div><div className="pixel-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></section>
    <section className="wrap news-section"><div className="section-head"><p className="section-label">news</p></div><div className="news"><article><time>JUL 2026</time><p>Released <strong>sphinx-spladex</strong>, an inference-free search extension for Sphinx documentation.</p></article><article><time>JUN 2026</time><p>Research intern at The Innovation Lab, working on sparse retrieval for code documentation.</p></article><article><time>FEB 2026</time><p>Started undergraduate research on provenance-based intrusion detection.</p></article></div></section>
    <section className="wrap experience"><p className="section-label">/ experience</p><div className="experience-grid"><div><time>2026 — now</time><h3>Undergraduate Researcher</h3><p>PES University · Provenance-based intrusion detection</p></div><div><time>JUN — JUL 2026</time><h3>Research Intern</h3><p>The Innovation Lab · Semantic search for code documentation</p></div><div><time>2024 — now</time><h3>B.Tech, AI &amp; ML</h3><p>PES University · CGPA 9.72 / 10</p></div></div></section>
    <section id="projects" className="wrap block"><div className="title-row"><p className="section-label">projects</p><span className="count">{String(projects.length).padStart(2, "0")}</span></div><div className="project-grid">{projects.map((project, index) => <a className="project-card" href={project.href} key={project.title} target="_blank" rel="noreferrer"><span className="number">0{index + 1}</span><div><h3>{project.title}</h3><p>{project.description}</p><p className="project-tag">{project.tag}</p></div><span className="card-arrow">↗</span></a>)}</div></section>
    <section id="til" className="wrap block"><div className="title-row"><p className="section-label">today i learned</p><span className="count">{String(notes.length).padStart(2, "0")}</span></div><div className="notes">{notes.map(note => <article className="note" key={note.title}><div className="note-meta"><time>{note.date}</time><span>{note.time}</span></div><h3>{note.title}</h3><p>{note.description}</p><a href="#til">read →</a></article>)}</div></section>
    <section id="art" className="wrap block art"><div className="title-row"><p className="section-label">art</p></div><div className="art-grid"><div className="art-placeholder p1"><span>art / 01</span></div><div className="art-placeholder p2"><span>art / 02</span></div><div className="art-placeholder p3"><span>art / 03</span></div></div></section>
    <footer className="wrap"><p>© 2026 arvind</p><a href="#about">top ↑</a></footer>
  </main>;
}
