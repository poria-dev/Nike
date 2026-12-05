
import getdata from '@/app/api/getdata'
import React, { Suspense } from 'react'
import {
    Box,
    Container,
    Grid,
    Typography
} from '@mui/material'

import ProductCard from '@/app/components/ProductCard'
import Loading from '@/app/loading'
import ProductList from '@/app/components/ProductList'

async function CategoryPage({ params }) {

    const { slug } = await params

    const url = 'https://6ae09124be3bc8fead9777f8.mockapi.io/productsShop'

    const products = slug.toLowerCase() === 'all'
        ? await getdata(url)
        : await getdata(`${url}?category=${encodeURIComponent(slug)}`)

    return (
        <Container
            maxWidth="xl"
            sx={{
                pt: 18,
                pb: 8
            }}
        >

            <Box sx={{ mb: 4 }}>

                <Typography
                    fontSize={{ xs: 26, md: 34 }}
                    fontWeight={800}
                    color="#292524"
                >
                    {slug === 'all' ? 'All Products' : slug}
                </Typography>

                <Typography
                    color="#78716C"
                    fontSize={14}
                    sx={{ mt: 1 }}
                >
                    {products.length} Products
                </Typography>

            </Box>

            <ProductList
                products={products}
                url={url}
                slug={slug}
            />

            {products.length === 0 && (

                <Typography
                    textAlign="center"
                    sx={{ py: 10 }}
                    color="text.secondary"
                >
                    No products found.
                </Typography>

            )}

        </Container>
    )
}

export default function Page({ params }) {

    return (
        <Suspense
            fallback={
                <Container maxWidth="xl" sx={{ pt: 18, pb: 8 }}>
                    <Loading />
                </Container>
            }
        >
            <CategoryPage params={params} />
        </Suspense>
    )
}
