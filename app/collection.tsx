export function CollectionHeader({ title, description }: {
    title: string;
    description: string;
}) {
    return (
        <header className="page-head wrap">
            <h1>{title}</h1>
            <p>{description}</p>
        </header>
    );
}

export function CollectionSection({ title, children }: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section className="wrap section">
            <h2>{title}</h2>
            {children}
        </section>
    );
}
