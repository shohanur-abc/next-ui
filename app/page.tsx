import { blocks } from "@/packages/registry";
import { buildIndexDB } from "@/lib/inverted-index";
import { Main } from "./main";

const blockIdxDB = buildIndexDB({
    list: blocks,
    tagsStr: "tags",
});

const metadata = blocks.map(({ name, span }) => ({
    name,
    span,
}));

export default async function Page() {

    return (

        <main className="flex flex-col gap-6">
            <Main metadata={metadata} blockIdxDB={blockIdxDB} />
        </main>
    )
}
