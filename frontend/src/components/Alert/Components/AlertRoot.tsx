import useAlertContext from "@/src/contexts/AlertContext"
import { ShowAlertOptions } from "@/src/types/Alert.type"
import { AnimatePresence, motion } from "motion/react"
import AlertItem from "./AlertItem"

export function AlertRoot({ alert }: { alert: ShowAlertOptions[] }) {

    const { closeAlert } = useAlertContext()

    return (
        <div className='fixed top-4 right-4 flex flex-col items-end gap-2 pointer-events-none z-50 w-full'>
            <AnimatePresence mode='popLayout'>
                {alert.map((_, i) => (
                    <AlertItemWrapper alert={_} closeAlert={closeAlert} />
                ))}
            </AnimatePresence>
        </div>
    )
}


type AlertItemWrapperProps = {
    alert: ShowAlertOptions,
    closeAlert: (id: string) => void
}

const AlertItemWrapper = ({ alert, closeAlert }: AlertItemWrapperProps) => {
    return (
        <motion.div
            id={alert.id}
            layout
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            onClick={() => closeAlert(alert.id!)}
            className="pointer-events-auto border-none bg-transparent">
            <AlertItem type={alert.type} text={alert.text} />
        </motion.div>
    );
};