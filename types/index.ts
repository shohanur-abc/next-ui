
export interface BlockShort {
    name: string
    span?: number
}

export interface Block<Tag extends string = string> extends BlockShort {
    tags: Tag[]
    description: string
    filePath: string
    imports?: string[]
}
