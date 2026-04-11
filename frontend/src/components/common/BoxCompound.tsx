import React from "react"
import AmountAnimations from "../Dashboard/animations/AmountAnimations";


export function Container({ children, cols = 'grid-cols-2', classAdd }: { children: React.ReactNode, cols?: string, classAdd?: string }) {
    return <div className={`grid ${cols} ${classAdd} grid-rows-[150px_1fr_150px]`}>{children}</div>
}

export function Box({ children, grid_span = '', classAdd }: Readonly<{ children: React.ReactNode, grid_span?: string, classAdd?: string }>) {
    return <div className={`bg-white p-4 m-2 rounded-lg border border-border-subtle ${grid_span} shadow-lg shadow-black/10 ${classAdd}`}>{children}</div>
}


export function Title({ title, align }: Readonly<{ title: string; align?: string }>) {
    return (
        <h1 className={`text-lg text-text-base font-bold gap-1 ${align}`}>{title}</h1>
    )
}

export function Description({ description, align = 'text-center' }: Readonly<{ description: string, align?: 'text-start' | 'text-center' | 'text-end' }>) {
    return <p className={`text-text-muted text-md mt-2 ${align}`}>{description}</p>
}


export function Text({ text }: Readonly<{ text: string }>) {
    return <p className="text-gray-100 text-lg">{text}</p>
}

export function Amount({ amount, classes, isFormatted = true }:
    Readonly<{ amount: string, classes?: string, isFormatted?: boolean }>) {
    return <AmountAnimations amount={amount} classes={classes} isFormatted={isFormatted} />
}

export function Content({ children, classToAdd }: { children: React.ReactNode, classToAdd?: string }) {
    return <div className={`h-full flex flex-col ${classToAdd}`}>{children}</div>
}


export function Table({ data, isAmountFormatted = true }: { data: { title: string, amount: number }[], isAmountFormatted?: boolean }) {
    return (
        <>
            {
                data.map((item, i) => (
                    <Content key={i} classToAdd="justify-around items-center">
                        <Description description={item.title} />
                        <AmountAnimations amount={item.amount.toString()} isFormatted={isAmountFormatted} classes="text-center" />
                    </Content>
                ))
            }
        </>
    )
}



export const BoxCompound = {
    Amount,
    Box,
    Container,
    Content,
    Description,
    Table,
    Text,
    Title,
}