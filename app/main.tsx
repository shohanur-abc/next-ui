"use client";

import { Example, ExampleWrapper } from "@/components/example";
import { BlockFactory } from "@/hooks/use-tag-store";
import blocks from "@/packages/registry-imports";
import type { BlockShort } from "@/types";
import { useState } from "react";
import { Pattern } from "./header";
import { VisibleItems } from "@/hooks/visible-items";

type MainProps<Tag extends string> = {
    metadata: BlockShort[];
    blockIdxDB: ReadonlyMap<Tag, Set<number>>;
};

export function Main({ metadata, blockIdxDB }: MainProps<string>) {
    const [useBlockStore] = useState(() =>
        BlockFactory({
            idxDb: blockIdxDB,
            blockList: blocks,
            metadata,
        }),
    );

    const filteredBlocks = useBlockStore((s) => s.filteredBlocks);

    return (
        <div className="flex flex-col gap-6">
            <Pattern useBlockStore={useBlockStore} />

            <ExampleWrapper className="grid-cols-1 @4xl:grid-cols-2 @7xl:grid-cols-3">
                <VisibleItems
                    items={filteredBlocks}
                    defaultHeight={320}
                    keepMounted={false}
                    rootMargin="400px"
                    className="rounded-lg"
                    getItemStyle={(b) => ({
                        gridColumn: `span ${b.span ?? 1}`,
                    })}
                    renderItem={(b, index, visible) => {
                        const Component = b.component;

                        return (
                            <>
                                {visible ?
                                    <Example title={b.name} containerClassName="h-full">
                                        <Component />
                                    </Example>
                                    : null}
                            </>

                        );
                    }}
                />
            </ExampleWrapper>
        </div>
    );
}