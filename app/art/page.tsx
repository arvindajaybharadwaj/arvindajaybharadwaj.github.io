import { CollectionHeader, CollectionSection } from "../collection";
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
            <CollectionHeader title="Art" description="Sketches, paintings and digital work." />
            <CollectionSection title="Gallery">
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
            </CollectionSection>
        </PageShell>
    );
}
