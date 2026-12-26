import { copyFile, readdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../content/", import.meta.url);
const folders = ["about", "news", "experience", "achievements", "projects", "publications"];

const parse = (raw) => {
  const [, front = "", body = ""] =
    raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) || [];

  return {
    ...Object.fromEntries(
      front
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          const [key, ...value] = line.split(":");
          return [key.trim(), value.join(":").trim().replace(/^['"]|['"]$/g, "")];
        }),
    ),
    body: body.trim(),
  };
};

const content = {};
for (const folder of folders) {
  const directory = new URL(`${folder}/`, root);
  content[folder] = await Promise.all(
    (await readdir(directory))
      .filter((file) => file.endsWith(".md"))
      .sort()
      .map(async (file) => ({
        ...parse(await readFile(new URL(file, directory), "utf8")),
        slug: file.replace(/^\d+-/, "").replace(/\.md$/, ""),
      })),
  );
}

await copyFile(new URL("profile/Arvind.jpg", root), new URL("../public/arvind.jpg", import.meta.url));
await writeFile(
  new URL("../app/content.generated.ts", import.meta.url),
  `// Generated from content/*.md.\nexport const content = ${JSON.stringify(content, null, 2)} as const;\n`,
);
