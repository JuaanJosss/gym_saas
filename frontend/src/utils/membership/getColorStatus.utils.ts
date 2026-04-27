import { status } from "@/src/types/Memberships/memberships.type";

export function getStatusBgColor(sta: string) {

    switch (sta) {
        case status.active:
            return 'bg-emerald-200 border-2 border-emerald-800 text-emerald-800';
        default:
            return 'bg-red-200 border-2 border-red-800 text-red-800'
    }
}