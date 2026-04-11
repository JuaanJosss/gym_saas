import { ModalRoot } from "@/src/components/Modal/provider/ModalProvider";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {

    return (
        <main className="overflow-hidden">
            {children}
            <ModalRoot type="information" />
        </main>
    )
}
