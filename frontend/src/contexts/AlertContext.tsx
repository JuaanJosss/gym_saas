import React, { useContext } from 'react'
import { AlertContextType } from '../types/Alert.type';

export const AlertContext = React.createContext<AlertContextType | undefined>(undefined)

export default function useAlertContext() {
    const context = useContext(AlertContext);

    if (!context) {
        throw Error('El context debe de estar dentro del provider')
    }

    return context
}
