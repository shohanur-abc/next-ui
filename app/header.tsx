"use client";

import { Fragment, type CSSProperties } from "react";

import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxItem,
    ComboboxList,
    ComboboxValue,
} from "@/components/ui/combobox";
import type { BlockStore } from "@/hooks/use-tag-store";

type PatternProps<Tag extends string> = {
    useBlockStore: BlockStore<Tag>;
};

export function Pattern<Tag extends string>({
    useBlockStore,
}: PatternProps<Tag>) {
    const allTags = useBlockStore((s) => s.allTags);
    const selectedTags = useBlockStore((s) => s.selectedTags);
    const setSelectedTags = useBlockStore((s) => s.setSelectedTags);
    const clearTags = useBlockStore((s) => s.clearTags);

    const items = [...allTags];
    const selectedValues = [...selectedTags];

    return (
        <div className="sticky top-0 z-10 w-full rounded-none px-12 py-1">
            <Combobox
                multiple
                autoHighlight
                items={items}
                value={selectedValues}
                onValueChange={(values) => {
                    if (values.length === 0) {
                        clearTags();
                        return;
                    }

                    const next = new Set(values as Tag[]);

                    for (const tag of selectedTags) {
                        if (!next.has(tag)) {
                            setSelectedTags(tag);
                            return;
                        }
                    }

                    for (const tag of next) {
                        if (!selectedTags.has(tag)) {
                            setSelectedTags(tag);
                            return;
                        }
                    }
                }}
            >
                <ComboboxChips className="rounded-none border-none bg-transparent focus-within:ring-0 focus-within:ring-offset-0">
                    <ComboboxValue>
                        {(values: Tag[]) => (
                            <Fragment>
                                {values.map((value: Tag) => (
                                    <ComboboxChip
                                        key={value}
                                        className="bg-primary text-primary-foreground dark:bg-primary"
                                    >
                                        {value}
                                    </ComboboxChip>
                                ))}

                                <ComboboxChipsInput placeholder="Select Tags..." />
                            </Fragment>
                        )}
                    </ComboboxValue>
                </ComboboxChips>

                <ComboboxContent
                    style={{ "--anchor-width": "100px" } as CSSProperties}
                >
                    <ComboboxEmpty>No items found.</ComboboxEmpty>

                    <ComboboxList>
                        {(item) => (
                            <ComboboxItem key={item} value={item}>
                                {item}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </div>
    );
}