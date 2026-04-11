"use client"
import { currencyFormat } from '@/src/utils/formatters';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect } from 'react';

export default function AmountAnimations({ amount, isFormatted, classes }: { amount: string, isFormatted?: boolean, classes?: string }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, v => isFormatted ? currencyFormat(Math.round(v)) : Math.round(v).toString());

    useEffect(() => {
        const controls = animate(count, Number(amount), {
            duration: 2,
            ease: 'easeOut',
        });

        return controls.stop;
    }, [amount])

    return (

        <motion.span
            initial={{ opacity: 0, }}
            animate={{ opacity: 1, }}
            transition={{ duration: 1.5 }}
            className={`mt-auto w-full ${classes} `}
        >
            {rounded}
        </motion.span>
    )
}
