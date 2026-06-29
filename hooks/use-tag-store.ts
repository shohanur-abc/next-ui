import { createIndexSearch } from "@/lib/inverted-index";
import type { BlockShort } from "@/types";
import type { ComponentType } from "react";
import { create, type StoreApi, type UseBoundStore } from "zustand";

type BlockEntry = BlockShort & {
    component: ComponentType;
};

type BlockFactoryType<Tag extends string> = {
    idxDb: ReadonlyMap<Tag, Set<number>>;
    blockList: readonly ComponentType[];
    metadata: readonly BlockShort[];
};

export interface BlockState<Tag extends string> {
    allTags: Set<Tag>;
    selectedTags: Set<Tag>;
    filteredBlocks: BlockEntry[];
    setSelectedTags: (tag: Tag) => void;
    clearTags: () => void;
}

export type BlockStore<Tag extends string = string> = UseBoundStore<
    StoreApi<BlockState<Tag>>
>;

export const BlockFactory = <Tag extends string>({
    idxDb,
    blockList,
    metadata,
}: BlockFactoryType<Tag>): BlockStore<Tag> => {
    const indexSearch = createIndexSearch(idxDb);

    const allBlocks: BlockEntry[] = metadata.map((meta, index) => ({
        ...meta,
        component: blockList[index],
    }));

    const filterBlocks = (tags: Set<Tag>): BlockEntry[] => {
        if (tags.size === 0) return allBlocks;

        return [...indexSearch.search([...tags], "AND")]
            .map((id) => allBlocks[id])
            .filter((block): block is BlockEntry => block !== undefined);
    };

    return create<BlockState<Tag>>((set) => ({
        allTags: new Set(idxDb.keys()),
        selectedTags: new Set(),
        filteredBlocks: allBlocks,

        clearTags: () =>
            set({
                selectedTags: new Set(),
                filteredBlocks: allBlocks,
            }),

        setSelectedTags: (tag) =>
            set((state) => {
                const next = new Set(state.selectedTags);

                next.has(tag)
                    ? next.delete(tag)
                    : next.add(tag);

                return {
                    selectedTags: next,
                    filteredBlocks: filterBlocks(next),
                };
            }),
    }));
};
