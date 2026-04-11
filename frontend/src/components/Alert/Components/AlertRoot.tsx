import useAlertContext from "@/src/contexts/AlertContext"
import { AlertStatusType } from "@/src/types/Alert.type"
import { motion } from "motion/react"
import AlertItem from "./AlertItem"

export function AlertRoot({ text, type, id }: { text: string, type: AlertStatusType, id: string }) {

    const { closeAlert } = useAlertContext()

    return (
        <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            layout
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => closeAlert(id)}>
            <AlertItem type={type} text={text} />
        </motion.div>
    )
}