
'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'

import {
    Box,
    Grid,
    Typography,
    Stack,
    Skeleton,
    Drawer,
    Button,
    IconButton,
    Slider,
    Chip,
    Divider,
    FormControl,
    Select,
    MenuItem
} from '@mui/material'

import {
    motion,
    AnimatePresence
} from 'motion/react'

import {
    ShoppingBagOutlined,
    FilterList,
    Close,
    RestartAlt,
    Tune,
    KeyboardArrowDown
} from '@mui/icons-material'

import ProductCard from '@/app/components/ProductCard'

export default function ProductList({ products }) {

    const [loading, setLoading] = useState(false)
    const [filterOpen, setFilterOpen] = useState(false)

    const filterTimer = useRef(null)

    const [filters, setFilters] = useState({
        category: '',
        brand: '',
        priceRange: [0, 1000]
    })

    const minPrice = useMemo(() => {

        if (!products?.length) return 0

        return Math.floor(
            Math.min(...products.map(p => Number(p.price) || 0)) / 10
        ) * 10

    }, [products])

    const maxPrice = useMemo(() => {

        if (!products?.length) return 100

        return Math.ceil(
            Math.max(...products.map(p => Number(p.price) || 0)) / 10
        ) * 10

    }, [products])

    useEffect(() => {

        setFilters({
            category: '',
            brand: '',
            priceRange: [minPrice, maxPrice]
        })

    }, [products, minPrice, maxPrice])

    useEffect(() => {

        return () => clearTimeout(filterTimer.current)

    }, [])

    const categories = useMemo(() => {

        return [...new Set(
            (products || []).map(p => p.category).filter(Boolean)
        )]

    }, [products])

    const brands = useMemo(() => {

        return [...new Set(
            (products || []).map(p => p.brand).filter(Boolean)
        )]

    }, [products])

    const filteredProducts = useMemo(() => {

        return (products || []).filter(product => {

            const price = Number(product.price) || 0

            const matchesCategory =
                !filters.category ||
                product.category === filters.category

            const matchesBrand =
                !filters.brand ||
                product.brand === filters.brand

            const matchesPrice =
                price >= filters.priceRange[0] &&
                price <= filters.priceRange[1]

            return (
                matchesCategory &&
                matchesBrand &&
                matchesPrice
            )

        })

    }, [products, filters])

    const activeFiltersCount = [
        filters.category,
        filters.brand,
        filters.priceRange[0] !== minPrice ||
        filters.priceRange[1] !== maxPrice
    ].filter(Boolean).length

    const updateFilter = (key, value) => {

        clearTimeout(filterTimer.current)
        setLoading(true)

        filterTimer.current = setTimeout(() => {

            setFilters(prev => ({
                ...prev,
                [key]: value
            }))

            setLoading(false)

        }, 350)

    }

    const resetFilters = () => {

        clearTimeout(filterTimer.current)
        setLoading(true)

        filterTimer.current = setTimeout(() => {

            setFilters({
                category: '',
                brand: '',
                priceRange: [minPrice, maxPrice]
            })

            setLoading(false)

        }, 350)

    }

    const activeChips = []

    if (filters.category) {
        activeChips.push({
            label: filters.category,
            remove: () => updateFilter('category', '')
        })
    }

    if (filters.brand) {
        activeChips.push({
            label: filters.brand,
            remove: () => updateFilter('brand', '')
        })
    }

    if (
        filters.priceRange[0] !== minPrice ||
        filters.priceRange[1] !== maxPrice
    ) {
        activeChips.push({
            label: `$${filters.priceRange[0]} – $${filters.priceRange[1]}`,
            remove: () => updateFilter('priceRange', [minPrice, maxPrice])
        })
    }

    const selectStyle = {
        borderRadius: '12px',
        bgcolor: '#FAFAF9',
        fontSize: 13,
        fontFamily: 'var(--font-inter), sans-serif',
        color: '#292524',
        '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#E7E5E4'
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#A8A29E'
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#292524'
        }
    }

    return (

        <Box
            sx={{
                width: '100%',
                pt: { xs: 4, sm: 0 }
            }}
        >

            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                flexWrap="wrap"
                gap={2}
                sx={{
                    mb: { xs: 2.5, md: 3 },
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

                    <Button
                        onClick={() => setFilterOpen(true)}
                        startIcon={<FilterList />}
                        endIcon={
                            activeFiltersCount > 0 ? (
                                <Box
                                    sx={{
                                        minWidth: 19,
                                        height: 19,
                                        px: 0.5,
                                        borderRadius: '50%',
                                        bgcolor: '#292524',
                                        color: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 10,
                                        fontWeight: 700
                                    }}
                                >
                                    {activeFiltersCount}
                                </Box>
                            ) : null
                        }
                        sx={{
                            height: 43,
                            px: 2,
                            border: '1px solid #E7E5E4',
                            borderRadius: '12px',
                            color: '#292524',
                            fontSize: 12,
                            fontWeight: 700,
                            textTransform: 'none',
                            transition: 'all .25s ease',
                            '&:hover': {
                                bgcolor: '#F0EFED',
                                borderColor: '#A8A29E'
                            }
                        }}
                    >
                        Filter
                    </Button>

                    <Typography
                        sx={{
                            fontSize: 12,
                            fontWeight: 500,
                            color: '#A8A29E',
                            pt:2
                        }}
                    >
                        {filteredProducts.length} Products
                    </Typography>

                </Stack>

            </Stack>

            <AnimatePresence>

                {activeChips.length > 0 && (

                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                    >

                        <Stack
                            direction="row"
                            alignItems="center"
                            flexWrap="wrap"
                            gap={1}
                            sx={{ mb: 3 }}
                        >

                        </Stack>

                    </motion.div>

                )}

            </AnimatePresence>

            <Drawer
                anchor="right"
                open={filterOpen}
                onClose={() => setFilterOpen(false)}
                PaperProps={{
                    sx: {
                        width: { xs: '100%', sm: 420 },
                        maxWidth: '100%',
                        bgcolor: '#FAFAF9',
                        color: '#292524',
                        fontFamily: 'var(--font-inter), sans-serif',
                        boxShadow: '-15px 0 60px rgba(0,0,0,0.07)'
                    }
                }}
                slotProps={{
                    backdrop: {
                        sx: {
                            bgcolor: 'rgba(28,25,23,0.35)',
                            backdropFilter: 'blur(3px)'
                        }
                    }
                }}
            >

                <Box
                    sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >

                    <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{
                            px: { xs: 2.5, sm: 3.5 },
                            py: 2.5,
                            borderBottom: '1px solid #E7E5E4'
                        }}
                    >

                        <Stack direction="row" alignItems="center" spacing={1.5}>

                            <Box
                                sx={{
                                    width: 43,
                                    height: 43,
                                    bgcolor: '#F0EFED',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <Tune sx={{ fontSize: 21 }} />
                            </Box>

                            <Box>

                                <Typography
                                    sx={{
                                        fontFamily: 'var(--font-jakarta), sans-serif',
                                        fontSize: 19,
                                        fontWeight: 800,
                                        letterSpacing: '-0.04em'
                                    }}
                                >
                                    Filters
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 11,
                                        color: '#A8A29E',
                                        mt: 0.3
                                    }}
                                >
                                    Find your perfect match
                                </Typography>

                            </Box>

                        </Stack>

                        <IconButton
                            onClick={() => setFilterOpen(false)}
                            sx={{
                                width: 40,
                                height: 40,
                                border: '1px solid #E7E5E4',
                                borderRadius: '12px',
                                color: '#292524',
                                transition: 'all .2s ease',
                                '&:hover': {
                                    bgcolor: '#292524',
                                    color: '#fff',
                                    borderColor: '#292524'
                                }
                            }}
                        >
                            <Close sx={{ fontSize: 19 }} />
                        </IconButton>

                    </Stack>

                    <Box
                        sx={{
                            flex: 1,
                            overflowY: 'auto',
                            px: { xs: 2.5, sm: 3.5 },
                            pt: 8,
                            '&::-webkit-scrollbar': {
                                width: 4
                            },
                            '&::-webkit-scrollbar-thumb': {
                                bgcolor: '#D6D3D1',
                                borderRadius: 10
                            }
                        }}
                    >

                        <Box sx={{ mb: 3.5 }}>

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 1.8 }}
                            >

                                <Box>

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            fontWeight: 800,
                                            fontFamily: 'var(--font-jakarta), sans-serif'
                                        }}
                                    >
                                        Category
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            color: '#A8A29E',
                                            mt: 0.5
                                        }}
                                    >
                                        Explore different collections
                                    </Typography>

                                </Box>

                                <Typography
                                    sx={{
                                        fontSize: 10,
                                        fontWeight: 600,
                                        color: '#A8A29E'
                                    }}
                                >
                                    {categories.length} OPTIONS
                                </Typography>

                            </Stack>

                            <FormControl fullWidth size="small">

                                <Select
                                    displayEmpty
                                    value={filters.category}
                                    onChange={e => updateFilter('category', e.target.value)}
                                    IconComponent={KeyboardArrowDown}
                                    sx={{
                                        ...selectStyle,
                                        height: 48,
                                        '& .MuiSelect-select': {
                                            py: 1.5,
                                            px: 1.8
                                        }
                                    }}
                                >

                                    <MenuItem value="">All Categories</MenuItem>

                                    {categories.map(category => (

                                        <MenuItem key={category} value={category}>
                                            {category}
                                        </MenuItem>

                                    ))}

                                </Select>

                            </FormControl>

                        </Box>

                        <Divider sx={{ borderColor: '#E7E5E4', mb: 3.5 }} />

                        <Box sx={{ mb: 3.5 }}>

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 1.8 }}
                            >

                                <Box>

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            fontWeight: 800,
                                            fontFamily: 'var(--font-jakarta), sans-serif'
                                        }}
                                    >
                                        Brand
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            color: '#A8A29E',
                                            mt: 0.5
                                        }}
                                    >
                                        Choose your favorite brand
                                    </Typography>

                                </Box>

                                <Typography
                                    sx={{
                                        fontSize: 10,
                                        fontWeight: 600,
                                        color: '#A8A29E'
                                    }}
                                >
                                    {brands.length} OPTIONS
                                </Typography>

                            </Stack>

                            <FormControl fullWidth size="small">

                                <Select
                                    displayEmpty
                                    value={filters.brand}
                                    onChange={e => updateFilter('brand', e.target.value)}
                                    IconComponent={KeyboardArrowDown}
                                    sx={{
                                        ...selectStyle,
                                        height: 48,
                                        '& .MuiSelect-select': {
                                            py: 1.5,
                                            px: 1.8
                                        }
                                    }}
                                >

                                    <MenuItem value="">All Brands</MenuItem>

                                    {brands.map(brand => (

                                        <MenuItem key={brand} value={brand}>
                                            {brand}
                                        </MenuItem>

                                    ))}

                                </Select>

                            </FormControl>

                        </Box>

                        <Divider sx={{ borderColor: '#E7E5E4', mb: 3.5 }} />

                        <Box>

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 1 }}
                            >

                                <Box>

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            fontWeight: 800,
                                            fontFamily: 'var(--font-jakarta), sans-serif'
                                        }}
                                    >
                                        Price Range
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            color: '#A8A29E',
                                            mt: 0.5
                                        }}
                                    >
                                        Find products within your budget
                                    </Typography>

                                </Box>

                                <Box
                                    sx={{
                                        px: 1.3,
                                        py: 0.7,
                                        borderRadius: '8px',
                                        bgcolor: '#F0EFED'
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontSize: 10,
                                            fontWeight: 700,
                                            color: '#57534E'
                                        }}
                                    >
                                        USD
                                    </Typography>

                                </Box>

                            </Stack>

                            <Box
                                sx={{
                                    mt: 3,
                                    px: 1,
                                    pb: 1
                                }}
                            >

                                <Slider
                                    value={filters.priceRange}
                                    onChangeCommitted={(e, value) => updateFilter('priceRange', value)}
                                    valueLabelDisplay="auto"
                                    valueLabelFormat={value => `$${value}`}
                                    min={minPrice}
                                    max={Math.max(minPrice + 1, maxPrice)}
                                    step={5}
                                    disableSwap
                                    sx={{
                                        color: '#292524',
                                        '& .MuiSlider-thumb': {
                                            width: 19,
                                            height: 19,
                                            bgcolor: '#FAFAF9',
                                            border: '2px solid #292524',
                                            boxShadow: '0 2px 8px rgba(0,0,0,.12)',
                                            transition: 'box-shadow .2s ease',
                                            '&:hover, &.Mui-focusVisible': {
                                                boxShadow: '0 0 0 7px rgba(41,37,36,.09)'
                                            }
                                        },
                                        '& .MuiSlider-track': {
                                            border: 'none',
                                            height: 4
                                        },
                                        '& .MuiSlider-rail': {
                                            height: 4,
                                            bgcolor: '#E7E5E4',
                                            opacity: 1
                                        },
                                        '& .MuiSlider-valueLabel': {
                                            bgcolor: '#292524',
                                            fontSize: 11,
                                            borderRadius: '7px',
                                            fontWeight: 600
                                        }
                                    }}
                                />

                            </Box>

                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1.5}
                                sx={{ mt: 1 }}
                            >

                                <Box
                                    sx={{
                                        flex: 1,
                                        p: 1.5,
                                        border: '1px solid #E7E5E4',
                                        borderRadius: '12px',
                                        bgcolor: '#FFFFFF'
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontSize: 9,
                                            color: '#A8A29E',
                                            fontWeight: 700,
                                            letterSpacing: '0.08em',
                                            mb: 0.7
                                        }}
                                    >
                                        MINIMUM PRICE
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 17,
                                            fontWeight: 800,
                                            fontFamily: 'var(--font-jakarta), sans-serif',
                                            fontVariantNumeric: 'tabular-nums'
                                        }}
                                    >
                                        ${filters.priceRange[0]}
                                    </Typography>

                                </Box>

                                <Typography
                                    sx={{
                                        color: '#A8A29E',
                                        fontWeight: 600
                                    }}
                                >
                                    —
                                </Typography>

                                <Box
                                    sx={{
                                        flex: 1,
                                        p: 1.5,
                                        border: '1px solid #E7E5E4',
                                        borderRadius: '12px',
                                        bgcolor: '#FFFFFF'
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontSize: 9,
                                            color: '#A8A29E',
                                            fontWeight: 700,
                                            letterSpacing: '0.08em',
                                            mb: 0.7
                                        }}
                                    >
                                        MAXIMUM PRICE
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 17,
                                            fontWeight: 800,
                                            fontFamily: 'var(--font-jakarta), sans-serif',
                                            fontVariantNumeric: 'tabular-nums'
                                        }}
                                    >
                                        ${filters.priceRange[1]}
                                    </Typography>

                                </Box>

                            </Stack>

                        </Box>

                    </Box>

                    <Box
                        sx={{
                            px: { xs: 2.5, sm: 3.5 },
                            py: 2.5,
                            borderTop: '1px solid #E7E5E4',
                            bgcolor: '#FAFAF9',
                            boxShadow: '0 -8px 25px rgba(0,0,0,.025)'
                        }}
                    >

                        <Stack direction="row" spacing={1.5}>

                            <Button
                                fullWidth
                                onClick={resetFilters}
                                startIcon={<RestartAlt />}
                                sx={{
                                    height: 49,
                                    border: '1px solid #E7E5E4',
                                    borderRadius: '12px',
                                    color: '#57534E',
                                    fontSize: 12,
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    '&:hover': {
                                        bgcolor: '#F0EFED',
                                        borderColor: '#A8A29E'
                                    }
                                }}
                            >
                                Reset
                            </Button>

                            <Button
                                fullWidth
                                onClick={() => setFilterOpen(false)}
                                sx={{
                                    height: 49,
                                    bgcolor: '#292524',
                                    borderRadius: '12px',
                                    color: '#FFFFFF',
                                    fontSize: 12,
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    boxShadow: '0 5px 15px rgba(41,37,36,.12)',
                                    '&:hover': {
                                        bgcolor: '#44403C',
                                        transform: 'translateY(-1px)'
                                    }
                                }}
                            >
                                Show {filteredProducts.length} Products
                            </Button>

                        </Stack>

                    </Box>

                </Box>

            </Drawer>

            <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>

                <AnimatePresence mode="popLayout">

                    {!loading && filteredProducts.map((product, index) => (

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

            {!loading && filteredProducts.length === 0 && (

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
                            Try changing your filter options.
                        </Typography>

                    </Stack>

                </motion.div>

            )}

        </Box>
    )
}
