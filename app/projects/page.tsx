"use client";
import { PageShell, projects } from "../site";
export default function Projects() {
    return (
        <PageShell>
            <section className="page-head wrap">
                <h1>Projects</h1>
                <p>
                    I LOVE ML xD
                </p>
            </section>
            <section className="wrap content-section">
                <div className="project-grid">
                    {projects.map((project, index) => (
                        <a
                            className="project-card"
                            href={project.github || "https://github.com/arvindajaybharadwaj"}
                            target="_blank"
                            rel="noreferrer"
                            key={project.title}
                        >
                            <span className="number">0{index + 1}</span>
                            <div>
                                <h2>{project.title}</h2>
                                <p>{project.body}</p>
                                <small>{project.tag}</small>
                            </div>
                            <b>↗</b>
                        </a>
                    ))}
                </div>
            </section>
        </PageShell>
    );
}
