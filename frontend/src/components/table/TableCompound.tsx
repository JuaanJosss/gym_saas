import React from "react"
import OrderbyButton from "./OrderbyButton"
import { SortColumnType } from "@/src/types/filter/filters.types"


export function Table({ children }: { children: React.ReactNode }) {
    return (
        <div className="overflow-x-auto w-full table-fixed table-scroll h-[73vh]">
            <table className="w-full border-collapse table-fixed">
                {children}
            </table>
        </div>
    )
}

export function Header({ content }: { content: SortColumnType[] }) {
    return (
        <thead className={`border-b border-border-subtle pb-2 sticky top-0 bg-white z-10 `}>
            <tr>
                {content.map((c, i) => (<th key={i} className="text-center py-3 font-bold text-letter-primary">
                    <OrderbyButton ColumnSort={c.ColumnSort} ColumnName={c.ColumnName} />
                </th>))}
            </tr>
        </thead>
    )
}


export function Body({ children }: { children: React.ReactNode }) {
    return (
        <tbody className="divide-y divide-border-subtle">{children}</tbody>
    )
}


export function RowText({ text, w }: { text: string, w?: string }) {
    return <td className={`p-3 text-center font-semibold capitalize ${w}`}>{text}</td>
}

export function RowLoader({ span }: { span: number }) {
    return <tr><td colSpan={span} className="text-center p-5">Cargando...</td></tr>
}

export default {
    Table,
    Header,
    Body,
    RowLoader,
    RowText
}