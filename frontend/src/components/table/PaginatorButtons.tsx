'use client'

import useAllRoutesVars from '@/src/hooks/useAllRoutesVars'
import { routeVars } from '@/src/routes/routes'
import { CursorType, DirectionType } from '@/src/types/common/common.types'
import { ArrowLeftCircleIcon, ArrowRightCircleIcon } from '@heroicons/react/16/solid'



type buttonsProps = {
    page: number
    nextCursor: CursorType['nextCursor']
    prevCursor: CursorType['prevCursor']
}

export default function PaginatorButtons({ nextCursor, prevCursor, page }: buttonsProps) {
    const { pushParams, getParams } = useAllRoutesVars()


    const goToPage = (newPage: number, direction: DirectionType) => {
        const params = getParams()

        params.set(routeVars.page, newPage.toString())
        if (direction === 'next' && nextCursor) {
            params.set(routeVars.cursor, String(nextCursor));
        }

        if (direction === 'prev' && prevCursor) {
            params.set(routeVars.cursor, String(prevCursor));
        }

        // if (direction === 'prev' && page > 1) {
        //     params.delete(routeVars.cursor)
        //     params.delete(routeVars.direction)
        // }

        params.set(routeVars.direction, String(direction))
        pushParams(params)
    }

    return (
        <div className="w-4/12 flex justify-evenly items-center mt-4 mx-auto ">
            <button onClick={() => goToPage(page - 1, 'prev')}
                className="hover:cursor-pointer hover:text-border-subtle text-buttons-secondary transition-colors duration-300 disabled:text-border-subtle/20 disabled:cursor-not-allowed"
                disabled={page <= 1}><ArrowLeftCircleIcon className="size-9" /></button>
            <span className='py-1 px-2 rounded-md font-bold border-b-2 text-text-base text-xl'>{page}</span>
            <button
                onClick={() => goToPage(page + 1, 'next')}
                className="hover:cursor-pointer hover:text-border-subtle text-buttons-secondary transition-colors duration-300 disabled:text-border-subtle/20 disabled:cursor-not-allowed"
                disabled={!nextCursor}>
                <ArrowRightCircleIcon className="size-9" />
            </button>
        </div>
    )
}


