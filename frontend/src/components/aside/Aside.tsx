'use client'

import { routes } from "@/src/routes/routes";
import ButtonAside from "./ButtonAside";
import { ChartBarSquareIcon, CurrencyDollarIcon, UserIcon, IdentificationIcon } from '@heroicons/react/24/outline'
import { defaultParams } from "@/src/utils/router/getDefaultParams";

export type buttonAsideProps = {
    text: string;
    link: string;
    section: string;
    Icon: React.ElementType<React.SVGProps<SVGSVGElement>>;
}


export default function Aside() {

    const linkContent: buttonAsideProps[] = [
        {
            link: routes.HOME.link,
            text: routes.HOME.text,
            Icon: ChartBarSquareIcon,
            section: routes.HOME.link
        },
        {
            link: `${routes.MEMBERSHIPS.link}?${defaultParams}`,
            text: routes.MEMBERSHIPS.text,
            Icon: IdentificationIcon,
            section: routes.MEMBERSHIPS.link
        },
        {
            link: `${routes.SALES.link}?${defaultParams}`,
            text: routes.SALES.text,
            Icon: CurrencyDollarIcon,
            section: routes.SALES.link
        },
        {
            link: `${routes.MEMBERS.link}?${defaultParams}`,
            text: routes.MEMBERS.text,
            Icon: UserIcon,
            section: routes.MEMBERS.link
        }]


    return (
        <aside className="bg-white w-2/12 font-semibold flex flex-col text-center">
            <h1 className="font-bold text-3xl p-4 bg-ma text-text-base">Tu Gimnasio</h1>
            <div className="mt-20 space-y-1">
                {linkContent.map((link, i) => (
                    <ButtonAside value={link} key={i} />
                ))}
            </div>
        </aside>
    )
}


