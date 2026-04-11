export type AlertStatusType = 'success' | 'error' | 'information' | 'warning'

export type ShowAlertOptions = {
    text: string
    type: AlertStatusType
    time?: number
    id?: string
}

export type AlertConfigType = {
    color: string,
    icon: React.ElementType<React.SVGProps<SVGSVGElement>>
}

export type AlertContextType = {
    showAlert: (options: ShowAlertOptions) => void
    closeAlert: (id: string) => void
}
