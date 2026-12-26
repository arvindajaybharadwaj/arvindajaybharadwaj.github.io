import { CollectionHeader, CollectionSection } from "../collection";
import { PageShell } from "../site";
import { content } from "../content.generated";
import { Resources } from "../resources";

export default function Projects() {
    return (
        <PageShell>
            <CollectionHeader
                title="Projects"
                description="Research and coursework."
            />
            {["Research", "Other"].map(group => (
                <CollectionSection key={group} title={group + " projects"}>
                    {content.projects.filter(item => item.group === group).map(project => (
                        <article key={project.slug}>
                            <div className="meta">
                                {project.tag}
                                {"status" in project && <span>{project.status}</span>}
                            </div>
                            <h3>{project.title}</h3>
                            {project.body.split("\n\n").map(paragraph => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            <Resources slug={project.slug} />
                        </article>
                    ))}
                </CollectionSection>
            ))}
        </PageShell>
    );
}
