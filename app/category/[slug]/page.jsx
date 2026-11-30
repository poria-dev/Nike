
import getdata from '@/app/api/getdata'
import React, { Suspense } from 'react'
import {
    Box,
    Container,
    Grid,
    Typography
} from '@mui/material'

import ProductCard from '@/app/components/ProductCard'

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

            <Grid container spacing={{ xs: 2, md: 3 }}>

                {products.map((product) => (

                    <Grid
                        key={product.id}
                        size={{ xs: 6, sm: 4, md: 3 }}
                    >

                        <ProductCard product={product} />

                    </Grid>

                ))}

            </Grid>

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
                    <Typography color="#78716C">
                        Loading products...
                    </Typography>
                </Container>
            }
        >
            <CategoryPage params={params} />
        </Suspense>
    )
}
