import { status } from "@/src/types/Memberships/memberships.type";

export function getStatusBgColor(sta: string) {

    switch (sta) {
        case status.active:
            return 'bg-emerald-600';
        default:
            return 'bg-red-700'
    }
}