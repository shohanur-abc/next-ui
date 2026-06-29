
type Rule = (t: string) => string[] | false;

const rules: Rule[] = [
    (t) => t.startsWith('@/components/ui/')
        && t.split('/').slice(3).concat('shadcn'),

    (t) => t.startsWith('@/components/')
        && t.split('/').slice(2),

    (t) => t.startsWith('@remixicon')
        && ['remix-icon', 'icon'],
]


export function tagsFromPath(path: string): Set<string> {
    const tags = new Set<string>();
    for (const rule of rules) {
        const res = rule(path);
        if (res) {
            res.forEach(tag => tags.add(tag));
            break;
        }
    }
    return tags;
}

export async function tagGen(filePath: string): Promise<Set<string>> {
    const codeText = await Bun.file(filePath).text();
    const imports = collectImportPaths(codeText);
    return new Set(
        imports.values().flatMap((p) => tagsFromPath(p))
    );
}


export function collectImportPaths(code: string): Set<string> {
    const pattern = /^import(?:\s+type)?(?:[\s\S]*?\sfrom\s*)?["']([^"']+)["'];?/gm;
    return new Set(
        code.matchAll(pattern).map((m) => m[1])
    );
}

