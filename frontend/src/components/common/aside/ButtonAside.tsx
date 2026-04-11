"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonAsideProps } from "./Aside";

export default function ButtonAside({ value }: Readonly<{ value: buttonAsideProps }>) {
    const { text, link, section, Icon } = value;
    const pathname = usePathname();

    return (
        <Link className={`p-2 text-lg capitalize relative w-10/12 mx-auto rounded-2xl hover:cursor-pointer transition-all duration-700 before:duration-500 gap-2 flex items-center before:absolute before:content-[""] hover:before:h-0.5 before:top-12/12 before:scale-x-0 before:left-1/2 before:w-10/12 before:rounded-2xl before:-translate-x-1/2 before:origin-center hover:before:scale-x-100 before:z-10 ${pathname === section ? 'before:scale-x-100 before:h-0.5 before:bg-border-subtle text-shadow-text-base bg-accent transition-color' : 'before:bg-bg-surface hover:text-text-base hover:bg-accent'}`}
            href={link}>
            <Icon className="size-5.5" />
            {text}
        </Link>
    )
}
