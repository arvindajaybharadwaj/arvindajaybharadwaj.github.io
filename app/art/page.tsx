import { readdir } from "node:fs/promises";
import path from "node:path";
import { PageShell } from "../site";

const IMAGE_EXTENSIONS = /\.(avif|gif|jpe?g|png|webp)$/i;

async function getArtwork() {
    const artDirectory = path.join(process.cwd(), "public", "art");

    try {
        return (await readdir(artDirectory))
            .filter((file) => IMAGE_EXTENSIONS.test(file))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    } catch {
        return [];
    }
}

export default async function Art() {
    const artwork = await getArtwork();

    return (
        <PageShell>
            <section className="page-head wrap">
                <h1>Art</h1>
                <p>I like sketching, painting, and digital art :D</p>
            </section>
            <section className="wrap content-section">
                <div className="art-grid">
                    {artwork.map((file, index) => (
                        <figure className="art-piece" key={file}>
                            <img
                                src={`/art/${encodeURIComponent(file)}`}
                                alt={`Artwork ${index + 1}`}
                                loading="lazy"
                            />
                        </figure>
                    ))}
                </div>
            </section>
        </PageShell>
    );
}
