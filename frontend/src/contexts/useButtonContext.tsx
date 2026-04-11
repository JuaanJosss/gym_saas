import { createContext, useContext } from "react";
import { Period } from "../enums/commons/period.enum";


type ButtonContextType = {
    period: Period;
    togglePeriod: () => void;
}

export const ButtonContext = createContext<ButtonContextType | undefined>(undefined);

export function useButtonContext() {
    const context = useContext(ButtonContext);

    if (!context) {
        throw new Error('useButtonContext must be used within a ButtonContainer');
    }

    return context;
}