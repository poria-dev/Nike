
'use client'

import { useEffect } from 'react'
import useCartStore from '@/app/store/Cardstore'

export default function CardHydration() {

    useEffect(() => {
        useCartStore.persist.rehydrate()
    }, [])

    return null
}
