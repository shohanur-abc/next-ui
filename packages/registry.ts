import { collectImportPaths, tagsFromPath } from "@/lib/tag-gen";
import type { Block } from "@/types";
import { dirname, join } from "node:path";

const PKG_DIR = join(process.cwd(), "packages");

function abs(filePath: string) {
    return join(PKG_DIR, filePath);
}

const registryDirs = await Array.fromAsync(
    new Bun.Glob("**/registry.json").scan(PKG_DIR),
).then((files) => files.map((file) => dirname(file)));

export const blocks = await Promise.all(
    registryDirs.map(async (dir) => {
        const registry = await Bun.file(abs(`${dir}/registry.json`)).json() as Block[];

        return Promise.all(
            registry.map(async ({ tags, filePath, ...rest }) => {
                const fullPath = abs(`${dir}/${filePath}.tsx`);
                const file = await Bun.file(fullPath).text();
                const imports = collectImportPaths(file);
                const tagsFromImports = new Set(
                    imports.values().flatMap((p) => tagsFromPath(p)),
                );

                return {
                    ...rest,
                    filePath: `${dir}/${filePath}`,
                    tags: [...new Set([...tags, ...tagsFromImports])],
                    imports: [...imports],
                    size: file.length,
                };
            }),
        );
    }),
).then((res) =>
    res
        .flat()
        .sort((a, b) => a.tags.length - b.tags.length || a.size - b.size)
        .map(({ name, span, description, filePath, tags, imports }) => ({
            name,
            span,
            description,
            filePath,
            tags,
            imports,
        })),
);

if (import.meta.main) {
    await Bun.write(
        abs("registry-imports.ts"),
        `import dynamic from "next/dynamic";\n\nconst registryImports = [\n${blocks.map(({ filePath }) => `    dynamic(() => import("./${filePath}"))`)
            .join(",\n")},\n];\n\nexport default registryImports;\n`,
    );
}
