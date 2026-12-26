import { PageShell } from "./site";
import { content } from "./content.generated";
import { Resources } from "./resources";
import Image from "next/image";

export default function Home() {
    const about = content.about[0];
    return (
        <PageShell>
            <section className="hero wrap">
                <div>
                    <h1>{about.title}</h1>
                    {about.body.split("\n\n").map(text => <p key={text}>{text}</p>)}
                    <p className="education">{about.education}</p>
                    <div className="links">
                        <a href="/Arvind_Ajay_Bharadwaj_CV.pdf">CV ↗</a>
                        <a href="mailto:arvindajaybharadwaj23@gmail.com">Email ↗</a>
                        <a href="https://github.com/arvindajaybharadwaj">GitHub ↗</a>
                        <a href="https://linkedin.com/in/arvind-ajay-bharadwaj">LinkedIn ↗</a>
                    </div>
                </div>
                <Image unoptimized priority className="hero-photo" src="/arvind.jpg"
                    alt="Arvind Ajay Bharadwaj" width={848} height={1255} />
            </section>
            <section className="wrap section news">
                <h2>News</h2>
                {["Publications", "Awards", "Experience"].map(category => (
                    <article key={category}>
                        <h3>{category}</h3>
                        <ul>
                            {content.news.map(item =>
                                "category" in item && item.category === category ? (
                                    <li key={item.slug}>
                                        {item.body}
                                        {"date" in item && <time>{item.date}</time>}
                                    </li>
                                ) : null
                            )}
                        </ul>
                    </article>
                ))}
            </section>
            <section className="wrap section" id="publications">
                <h2>Publications &amp; manuscripts</h2>
                {content.publications.map(paper => {
                    const [before, after] = paper.body.split(about.title);
                    return (
                        <article key={paper.slug}>
                            <div className="meta">{paper.venue}
                                <span className={paper.status === "Accepted" ? "accepted" : ""}>{paper.status}</span>
                            </div>
                            <h3>{paper.title}</h3>
                            <p>{before}<strong>{about.title}</strong>{after}</p>
                            <Resources slug={paper.slug} />
                        </article>
                    );
                })}
            </section>
            <List title="Experience" items={content.experience} />
            <List title="Achievements and Extracurriculars" items={content.achievements} />
        </PageShell>
    );
}

function List({ title, items }: {
    title: string;
    items: readonly { title: string; date?: string; body: string }[];
}) {
    return (
        <section className="wrap section">
            <h2>{title}</h2>
            {items.map(item => (
                <article key={item.title}>
                    {item.date && <div className="meta">{item.date}</div>}
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                </article>
            ))}
        </section>
    );
}
