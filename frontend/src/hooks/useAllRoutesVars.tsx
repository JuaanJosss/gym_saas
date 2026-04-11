'use client'

import { useRouter, useSearchParams } from 'next/navigation';

export default function useAllRoutesVars() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const getParams = () => new URLSearchParams(searchParams.toString());

    const pushParams = (params: URLSearchParams) => {
        router.push(`?${params.toString()}`);
    };


    return {
        searchParams,
        router,
        getParams,
        pushParams
    }
}
