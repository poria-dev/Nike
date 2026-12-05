
'use client'

import React, { useState } from 'react'
import {
    Box,
    Grid,
    Select,
    MenuItem,
    Typography,
    Stack,
    FormControl,
    Skeleton,
    InputAdornment
} from '@mui/material'

import {
    motion,
    AnimatePresence
} from "motion/react"

import {
    KeyboardArrowDown,
    SwapVert,
    ShoppingBagOutlined
} from '@mui/icons-material'

import ProductCard from '@/app/components/ProductCard'

export default function ProductList({ products, url, slug }) {

    const [sortedProducts, setSortedProducts] = useState(products)
    const [sort, setSort] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSort = async (e) => {

        const value = e.target.value
        setSort(value)
        setLoading(true)

        try {

            const params = new URLSearchParams()

            if (slug.toLowerCase() !== 'all') {
                params.set('category', slug)
            }

            if (value) {
                const [sortBy, order] = value.split('-')
                params.set('sortBy', sortBy)
                params.set('order', order)
            }

            const res = await fetch(`${url}?${params.toString()}`)

            if (!res.ok) throw new Error('Failed to fetch products')

            const data = await res.json()

            setSortedProducts(data)

        } catch (error) {

            console.error(error)

        } finally {

            setLoading(false)

        }
    }

    return (
        <Box sx={{ width: '100%' }}>

            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'stretch', sm: 'center' }}
                justifyContent="space-between"
                spacing={2}
                sx={{
                    mb: { xs: 3, md: 4 },
                    pb: 2.5,
                    borderBottom: '1px solid #E7E5E4',
                    direction: 'ltr'
                }}
            >

                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                >

                </Stack>

                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent=""
                    spacing={1}
                    sx={{
                        direction: 'ltr',
                        alignSelf: { xs: 'flex-end', sm: 'auto' }
                    }}
                >

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                    >

                        <Typography
                            fontSize={13}
                            fontWeight={600}
                            color="#78716C"
                            sx={{ pt: 1 }}
                        >
                            Sort by
                        </Typography>

                    </Stack>

                    <FormControl size="small">

                        <Select
                            value={sort}
                            onChange={handleSort}
                            IconComponent={KeyboardArrowDown}
                            displayEmpty
                            sx={{
                                minWidth: { xs: 190, sm: 215 },
                                height: 43,
                                bgcolor: '#FAFAF9',
                                borderRadius: '12px',
                                fontSize: 13,
                                fontWeight: 700,
                                color: '#292524',

                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#E7E5E4'
                                },

                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#A8A29E'
                                },

                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#292524',
                                    borderWidth: 1
                                },

                                '& .MuiSelect-select': {
                                    py: 1.2,
                                    pl: 2
                                },

                                '& .MuiSvgIcon-root': {
                                    color: '#57534E'
                                }
                            }}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        mt: 1,
                                        borderRadius: '14px',
                                        border: '1px solid #E7E5E4',
                                        boxShadow: '0 15px 40px rgba(0,0,0,0.08)',

                                        '& .MuiMenuItem-root': {
                                            fontSize: 13,
                                            fontWeight: 600,
                                            py: 1.5
                                        }
                                    }
                                }
                            }}
                        >

                            <MenuItem value="">Featured</MenuItem>

                            <MenuItem value="createdAt-desc">
                                Newest Arrivals
                            </MenuItem>

                            <MenuItem value="price-asc">
                                Price: Low to High
                            </MenuItem>

                            <MenuItem value="price-desc">
                                Price: High to Low
                            </MenuItem>

                        </Select>

                    </FormControl>

                </Stack>

            </Stack>


            <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>

                <AnimatePresence mode="popLayout">

                    {!loading && sortedProducts.map((product, index) => (

                        <Grid
                            key={product.id}
                            size={{ xs: 6, sm: 4, md: 3 }}
                            component={motion.div}
                            layout
                            initial={{
                                opacity: 0,
                                y: 35,
                                scale: 0.96,
                                filter: 'blur(6px)'
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: 'blur(0px)',
                                transition: {
                                    duration: 0.55,
                                    delay: Math.min(index * 0.045, 0.4),
                                    ease: [0.22, 1, 0.36, 1]
                                }
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.94,
                                y: 12,
                                transition: {
                                    duration: 0.2
                                }
                            }}
                            whileHover={{
                                y: -6,
                                transition: {
                                    duration: 0.25,
                                    ease: 'easeOut'
                                }
                            }}
                        >

                            <ProductCard product={product} />

                        </Grid>

                    ))}

                </AnimatePresence>

                {loading && Array.from({ length: 16 }).map((val, index) => (

                    <Grid
                        key={index}
                        size={{ xs: 6, sm: 4, md: 3 }}
                    >

                        <Box>

                            <Skeleton
                                variant="rounded"
                                animation="wave"
                                sx={{
                                    width: '100%',
                                    aspectRatio: '0.82',
                                    borderRadius: '4px',
                                    bgcolor: '#F0EFED'
                                }}
                            />

                            <Skeleton
                                width="75%"
                                height={23}
                                sx={{ mt: 1.5 }}
                            />

                            <Skeleton
                                width="45%"
                                height={20}
                            />

                        </Box>

                    </Grid>

                ))}

            </Grid>


            {!loading && sortedProducts.length === 0 && (

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >

                    <Stack
                        alignItems="center"
                        justifyContent="center"
                        sx={{
                            py: 12,
                            textAlign: 'center'
                        }}
                    >

                        <ShoppingBagOutlined
                            sx={{
                                fontSize: 55,
                                color: '#D6D3D1',
                                mb: 2
                            }}
                        />

                        <Typography
                            fontSize={20}
                            fontWeight={800}
                            color="#292524"
                        >
                            No Products Found
                        </Typography>

                        <Typography
                            fontSize={13}
                            color="#A8A29E"
                            sx={{ mt: 1 }}
                        >
                            Try changing your sorting options.
                        </Typography>

                    </Stack>

                </motion.div>

            )}

        </Box>
    )
}
