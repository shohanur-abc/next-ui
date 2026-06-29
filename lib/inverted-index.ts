export type SearchMode = "AND" | "OR";

export interface Block<Tag extends string = string> {
    name: string;
    tags: Tag[];
}

type ArrayElement<T> = T extends readonly (infer U)[] ? U : never;
type TagOf<T, V extends keyof T> = Extract<ArrayElement<T[V]>, string>;


export function buildIndexDB<
    T extends Record<V, readonly string[]>,
    V extends keyof T & string,
>({
    list,
    tagsStr,
}: {
    list: readonly T[];
    tagsStr: V;
}): Map<TagOf<T, V>, Set<number>> {
    const idxdb = new Map<TagOf<T, V>, Set<number>>();

    list.forEach((item, index) => {
        for (const tag of item[tagsStr]) {
            const key = tag as TagOf<T, V>;

            idxdb.set(key, (idxdb.get(key) ?? new Set()).add(index));
        }
    });

    return idxdb;
}


export function createIndexSearch<Tag extends string>(
    idxdb: ReadonlyMap<Tag, Set<number>>,
) {
    const cache = new Map<string, Set<number>>();

    function search(tags: readonly Tag[], mode: SearchMode = "AND"): Set<number> {
        if (!tags.length) return new Set();

        const uniqueTags = [...new Set(tags)];
        const cacheKey = `${mode}:${uniqueTags.toSorted().join("\0")}`;

        const cached = cache.get(cacheKey);
        if (cached) return new Set(cached);

        const sets: Set<number>[] = [];

        for (const tag of uniqueTags) {
            const set = idxdb.get(tag);

            if (!set) {
                if (mode === "AND") return new Set();
                continue;
            }

            sets.push(set);
        }

        if (!sets.length) return new Set();

        const result =
            mode === "OR"
                ? sets.reduce((acc, set) => acc.union(set))
                : sets
                    .toSorted((a, b) => a.size - b.size)
                    .reduce((acc, set) => acc.intersection(set));

        cache.set(cacheKey, new Set(result));
        return result;
    }

    return {
        search,
        keys: () => idxdb.keys(),
        clearCache: () => cache.clear(),
    };
}