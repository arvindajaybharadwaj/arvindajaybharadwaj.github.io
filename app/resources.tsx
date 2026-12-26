import { content } from "./content.generated";

const labels = ["Code", "PyPI", "Dataset", "Model"] as const;

export function Resources({ slug }: { slug: string }) {
    const project = content.projects.find(item => item.slug === slug);
    if (!project) return null;
    const fields: Record<string, string> = project;
    const links = labels.filter(label => fields[label]);
    return links.length ? (
        <div className="links">
            {links.map(label => <a key={label} href={fields[label]}>{label} ↗</a>)}
        </div>
    ) : null;
}
