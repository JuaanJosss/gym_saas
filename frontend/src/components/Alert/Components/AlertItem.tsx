import { AlertStatusType } from "@/src/types/Alert.type";
import { ALERT_CONFIG, AlertConfigType } from "./AlertConfig";

export default function AlertItem({ type, text }: { type: AlertStatusType, text: string }) {
    const config: AlertConfigType = ALERT_CONFIG[type]
    const Icon = config.icon

    return (
        <div className={`flex items-center justify-center p-3 font-semibold text-white rounded-md hover:cursor-pointer max-w-96 ${config.color} gap-4`}>
            <Icon className='size-8' />
            {text}
        </div>
    )
}
