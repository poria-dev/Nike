
import getdata from '@/app/api/getdata'
import React, { Suspense } from 'react'
import { notFound } from 'next/navigation'
import Loading from '@/app/loading'
import Org from '@/app/components/products_org/org'

async function Another({ params }) {

    const { slug } = await params


    const products = await getdata(
        'https://6ae09124be3bc8fead9777f8.mockapi.io/productsShop'
    )

    const temp = products?.find(
        product => product.slug === slug
    )

    if (!temp) {
        notFound()
    }

    return (
        <Org products={products} temp={temp} />
    )
}

export default function page({ params }) {

    return (

        <Suspense fallback={
            <Loading />
        }>
            <Another params={params} />
        </Suspense>
    )

}
