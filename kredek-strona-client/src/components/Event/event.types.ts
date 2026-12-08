import { type LucideIcon } from "lucide-react"
import type React from "react"
interface Tag {
    icon: LucideIcon,
    title: string,
}

export interface EventType {
    variant: "init" | "cpc" | "mondays-in-it"
    title: string | React.ReactNode,
    description: string,
    tags: Tag[],
    learnMoreUrl: string,
    signUrl?: string
}
