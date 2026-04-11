import MembersFormRoot from "@/src/content-pages/members/MembersFormRoot";

export const MODAL_COMPONENTS = {
    member_root: MembersFormRoot,
} as const


export type ComponentsMapType = keyof typeof MODAL_COMPONENTS; 