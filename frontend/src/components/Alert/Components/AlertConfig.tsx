import { AlertStatusType } from "@/src/types/Alert.type";
import { CheckCircleIcon, XMarkIcon, ExclamationCircleIcon, InformationCircleIcon } from "@heroicons/react/24/outline";

export type AlertConfigType = {
    color: string,
    icon: React.ElementType<React.SVGProps<SVGSVGElement>>
}

export const ALERT_CONFIG: Record<AlertStatusType, AlertConfigType> = {
    success: {
        color: 'bg-green-600',
        icon: CheckCircleIcon
    },
    error: {
        color: 'bg-red-600',
        icon: XMarkIcon
    },
    warning: {
        color: 'bg-yellow-500',
        icon: ExclamationCircleIcon,
    },
    information: {
        color: 'bg-blue-500',
        icon: InformationCircleIcon,
    }
}
