'use client'

import { AlertContext } from '@/src/contexts/AlertContext'
import { ShowAlertOptions } from '@/src/types/Alert.type'
import { AnimatePresence, } from 'motion/react'
import React, { useCallback, useMemo, useState } from 'react'
import { AlertRoot } from '../Components/AlertRoot'

export default function AlertProvider({ children }: { children: React.ReactNode }) {
    const [alert, setAlert] = useState<ShowAlertOptions[]>([])

    const showAlert = useCallback((options: ShowAlertOptions) => {
        const { type: type, time = 3, text } = options;
        const id = Math.random().toString(36).substring(2, 9);

        setAlert((prev) => {
            const newAlert = { id, type, time, text }
            if (prev.length >= 5) {
                return [...prev.slice(1), newAlert]
            }
            return [...prev, { id, type: type, time, text }]
        });

        setTimeout(() => {
            setAlert(prev => prev.filter((alert) => alert.id !== id))
        }, time * 1000);

    }, []);


    const closeAlert = useCallback((id: string) => {
        const closedAlert = alert.filter(alert => alert.id !== id);
        if (!closedAlert) {
            return
        }

        setAlert(prev => [...prev, ...closedAlert])
    }, [])

    const value = useMemo(() => ({
        showAlert,
        closeAlert
    }), [showAlert, closeAlert]);

    return (
        <AlertContext.Provider value={value} >
            {children}
            <div className='fixed top-8 right-4 z-50 flex flex-col gap-2 pointer-events-none'>
                <AnimatePresence mode='popLayout'>
                    {alert.map((_, i) => <AlertRoot key={_.id} type={_.type} text={_.text} id={_.id!} />)}
                </AnimatePresence>
            </div>
        </AlertContext.Provider>
    )
}
