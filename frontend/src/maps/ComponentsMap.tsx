import MembersFormRoot from "@/src/components/members/MembersFormRoot";
import MembershipRoot from "../components/memberships/layout/MembershipRoot";

export const MODAL_COMPONENTS = {
    member_root: MembersFormRoot,
    membership_root: MembershipRoot
} as const


export type ComponentsMapType = keyof typeof MODAL_COMPONENTS; 