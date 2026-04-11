'use client'

import useAllRoutesVars from '@/src/hooks/useAllRoutesVars';
import { routeVars } from '@/src/routes/routes';
import { SortColumnType } from '@/src/types/filter/filters.types';
import { ChevronUpIcon } from '@heroicons/react/24/outline'

export default function OrderbyButton({ ColumnSort, ColumnName }: SortColumnType) {
    const { getParams, pushParams, searchParams } = useAllRoutesVars()

    const currentOrderby = searchParams.get(routeVars.orderby)
    const currentSort = searchParams.get(routeVars.sort)

    const isActive = currentOrderby === ColumnSort;
    const isAsc = currentSort === 'asc';

    const clickHandler = () => {
        const params = getParams()
        const currentSort = params.get(routeVars.sort);

        if (!isActive) {
            params.delete(routeVars.cursor);
            params.delete(routeVars.direction);
            params.set(routeVars.orderby, ColumnSort!)
            params.set(routeVars.sort, 'asc')
            params.set(routeVars.page, '1');

        } else if (currentSort === 'asc') {
            params.delete(routeVars.cursor);
            params.delete(routeVars.direction);
            params.set(routeVars.sort, 'desc');
            params.set(routeVars.page, '1');

        } else {
            params.delete(routeVars.cursor);
            params.delete(routeVars.direction);
            params.delete(routeVars.orderby);
            params.delete(routeVars.sort);
            params.set(routeVars.page, '1');
        }

        pushParams(params)
    }

    return (
        <button onClick={() => clickHandler()} className={`text-sm w-7/12 p-1 text-black transition-all duration-300 hover:cursor-pointer ${isActive ? 'bg-bg-highlight text-white rounded-lg' : 'hover:bg-bg-soft'}`}>
            {ColumnName && (
                <div className='capitalize flex gap-2 justify-center items-center'>
                    <span>{ColumnName}</span>
                    <ChevronUpIcon className={`${isActive ? '' : 'opacity-0'} size-4 transition-transform duration-300 inline-block ${isActive && !isAsc ? 'rotate-180' : ''}`} />
                </div>
            )}

            <div className={`flex gap-2 justify-center items-center capitalize`}>
            </div>
        </button>
    )
}

{/* <ChevronDownIcon className={`size-4 transition-transform duration-300 ${isActive && isAsc ? 'rotate-180' : ''}`} /> */ }
