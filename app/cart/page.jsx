
'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

import {
    Box,
    Container,
    Typography,
    Button,
    IconButton,
    Divider,
    Chip,
    Stack,
    CircularProgress
} from '@mui/material'

import {
    ArrowBack,
    ArrowForward,
    Add,
    Remove,
    ShoppingBagOutlined,
    LocalShippingOutlined,
    LockOutlined,
    DeleteOutlineOutlined
} from '@mui/icons-material'

import { motion, AnimatePresence } from 'motion/react'
import useCartStore from '@/app/store/Cardstore'

const API_URL = 'https://6ae09124be3bc8fead9777f8.mockapi.io/productsShop'

const formatPrice = (price, currency = 'EUR') =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency
    }).format(Number(price) || 0)

const getProductImage = (product, color) =>
    color?.images?.[0] ||
    product?.gallery?.[0] ||
    product?.colors?.[0]?.images?.[0] ||
    product?.images?.[0] ||
    ''

export default function Page() {

    const items = useCartStore(state => state.items)
    const removeFromCart = useCartStore(state => state.removeFromCart)
    const increaseQuantity = useCartStore(state => state.increaseQuantity)
    const decreaseQuantity = useCartStore(state => state.decreaseQuantity)

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [hydrated, setHydrated] = useState(false)

    useEffect(() => {
        useCartStore.persist.rehydrate()
        setHydrated(true)
    }, [])

    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await fetch(API_URL)
                if (!response.ok) throw new Error('Products request failed')

                const data = await response.json()
                setProducts(data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        getProducts()
    }, [])

    const totalQuantity = useMemo(
        () => items.reduce((total, item) => total + item.quantity, 0),
        [items]
    )

    const subtotal = useMemo(
        () => items.reduce(
            (total, item) =>
                total + Number(item.product?.price || 0) * item.quantity,
            0
        ),
        [items]
    )

    const recommendations = useMemo(() => {
        const cartSlugs = items.map(item => item.product?.slug)

        return products
            .filter(product => !cartSlugs.includes(product.slug))
            .slice(5, 9)
    }, [products, items])

    if (!hydrated) {
        return (
            <Box
                sx={{
                    minHeight: '70vh',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: '#FAFAF9'
                }}
            >
                <CircularProgress sx={{ color: '#111' }} />
            </Box>
        )
    }


    return (
        <Box
            sx={{
                minHeight: '100vh',
                width: '100%',
                maxWidth: '100%',
                bgcolor: '#FAFAF9',
                color: '#292524',
                pt: { xs: 19, sm: 18, md: 15 },
                pb: 10,
                mx: 'auto',
                overflowX: 'clip',
                boxSizing: 'border-box'
            }}
        >
            <Container
                maxWidth="xl"
                sx={{
                    width: '100%',
                    maxWidth: '100%',
                    px: { xs: 2, sm: 3, md: 4 },
                    boxSizing: 'border-box'
                }}
            >


                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        flexDirection: { xs: 'column', sm: 'row' },
                        gap: 2,
                        mb: { xs: 3, md: 5 }
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                fontSize: { xs: 34, sm: 42, md: 52 },
                                fontWeight: 900,
                                letterSpacing: '-2px',
                                lineHeight: 1
                            }}
                        >
                            Your Bag
                        </Typography>

                        <Typography
                            sx={{
                                mt: 1.5,
                                color: '#78716C',
                                fontSize: 14
                            }}
                        >
                            {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in your bag
                        </Typography>
                    </Box>

                    <Button
                        component={Link}
                        href="/category/all"
                        startIcon={<ArrowBack />}
                        sx={{
                            color: '#292524',
                            fontWeight: 800,
                            textTransform: 'none',
                            border: '1px solid #E7E5E4',
                            borderRadius: '50px',
                            px: 2.5,
                            py: 1.2,
                            '&:hover': {
                                bgcolor: '#F0EFEC',
                                borderColor: '#292524'
                            }
                        }}
                    >
                        Continue Shopping
                    </Button>
                </Box>

                <Divider sx={{ borderColor: '#E7E5E4', mb: 4 }} />

               

                {items.length === 0 ? (

                    <Box
                        sx={{
                            py: { xs: 8, md: 12 },
                            textAlign: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            flexDirection: 'column'
                        }}
                    >
                        <Box
                            sx={{
                                width: 100,
                                height: 100,
                                borderRadius: '50%',
                                bgcolor: '#F0EFEC',
                                display: 'grid',
                                placeItems: 'center',
                                mb: 3
                            }}
                        >
                            <ShoppingBagOutlined
                                sx={{ fontSize: 43, color: '#78716C' }}
                            />
                        </Box>

                        <Typography
                            sx={{
                                fontSize: { xs: 25, md: 32 },
                                fontWeight: 900,
                                mb: 1
                            }}
                        >
                            Your bag is empty
                        </Typography>

                        <Typography
                            sx={{
                                color: '#78716C',
                                fontSize: 14,
                                mb: 4,
                                px: 2
                            }}
                        >
                            Find something you love and add it to your bag.
                        </Typography>

                        <Button
                            component={Link}
                            href="/category/all"
                            endIcon={<ArrowForward />}
                            sx={{
                                bgcolor: '#111',
                                color: '#fff',
                                borderRadius: '50px',
                                px: 4,
                                py: 1.7,
                                fontWeight: 800,
                                textTransform: 'none',
                                '&:hover': { bgcolor: '#333' }
                            }}
                        >
                            Explore Products
                        </Button>
                    </Box>

                ) : (

                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'minmax(0, 1fr)',
                                lg: 'minmax(0, 1fr) 370px'
                            },
                            gap: { xs: 4, lg: 7 },
                            alignItems: 'start',
                            minWidth: 0
                        }}
                    >

                 

                        <Box sx={{ minWidth: 0, width: '100%' }}>

                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    mb: 3
                                }}
                            >
                                <Typography sx={{ fontSize: 19, fontWeight: 900 }}>
                                    Shopping Bag
                                </Typography>

                                <Typography sx={{ color: '#78716C', fontSize: 13 }}>
                                    {totalQuantity} products
                                </Typography>
                            </Box>

                            <Stack spacing={2} sx={{ minWidth: 0 }}>
                                <AnimatePresence mode="popLayout">
                                    {items.map(item => {

                                        const product = item.product
                                        const image = getProductImage(product, item.color)

                                        return (
                                            <motion.div
                                                key={item.key}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{
                                                    opacity: 0,
                                                    x: -25,
                                                    height: 0
                                                }}
                                                transition={{ duration: 0.3 }}
                                                style={{ width: '100%', minWidth: 0 }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        flexDirection: 'row',
                                                        gap: { xs: 1.5, sm: 3 },
                                                        p: { xs: 1.2, sm: 2.5 },
                                                        width: '100%',
                                                        minWidth: 0,
                                                        boxSizing: 'border-box',
                                                        bgcolor: '#fff',
                                                        border: '1px solid #E7E5E4',
                                                        borderRadius: { xs: '14px', sm: '18px' },
                                                        transition: '.3s',
                                                        '&:hover': {
                                                            borderColor: '#CFCAC4'
                                                        }
                                                    }}
                                                >

                                                   

                                                    <Box
                                                        sx={{
                                                            width: { xs: 100, sm: 160 },
                                                            minWidth: { xs: 100, sm: 160 },
                                                            height: { xs: 115, sm: 170 },
                                                            position: 'relative',
                                                            bgcolor: '#F5F5F4',
                                                            borderRadius: '12px',
                                                            overflow: 'hidden',
                                                            alignSelf: 'flex-start'
                                                        }}
                                                    >
                                                        {image && (
                                                            <Box
                                                                component="img"
                                                                src={image}
                                                                alt={product?.title || 'Nike product'}
                                                                sx={{
                                                                    width: '100%',
                                                                    height: '100%',
                                                                    objectFit: 'contain',
                                                                    p: 1,
                                                                    boxSizing: 'border-box'
                                                                }}
                                                            />
                                                        )}
                                                    </Box>

                                                   

                                                    <Box
                                                        sx={{
                                                            flex: 1,
                                                            minWidth: 0,
                                                            overflow: 'hidden',
                                                            display: 'flex',
                                                            flexDirection: 'column'
                                                        }}
                                                    >

                                                      

                                                        <Box
                                                            sx={{
                                                                display: 'flex',
                                                                justifyContent: 'space-between',
                                                                alignItems: 'flex-start',
                                                                gap: 0.5,
                                                                minWidth: 0
                                                            }}
                                                        >
                                                            <Box sx={{ minWidth: 0, flex: 1 }}>

                                                                <Typography
                                                                    sx={{
                                                                        fontSize: { xs: 13, sm: 17 },
                                                                        fontWeight: 900,
                                                                        lineHeight: 1.4,
                                                                        overflowWrap: 'anywhere',
                                                                        wordBreak: 'break-word'
                                                                    }}
                                                                >
                                                                    {product?.title}
                                                                </Typography>

                                                                <Typography
                                                                    sx={{
                                                                        color: '#78716C',
                                                                        fontSize: { xs: 10, sm: 12 },
                                                                        mt: 0.5,
                                                                        overflowWrap: 'anywhere'
                                                                    }}
                                                                >
                                                                    {product?.subtitle || product?.category}
                                                                </Typography>

                                                            </Box>

                                                            <IconButton
                                                                size="small"
                                                                onClick={() => removeFromCart(item.key)}
                                                                sx={{
                                                                    color: '#A8A29E',
                                                                    flexShrink: 0,
                                                                    alignSelf: 'flex-start',
                                                                    p: { xs: 0.5, sm: 1 },
                                                                    '&:hover': {
                                                                        color: '#DC2626',
                                                                        bgcolor: '#FEF2F2'
                                                                    }
                                                                }}
                                                            >
                                                                <DeleteOutlineOutlined fontSize="small" />
                                                            </IconButton>
                                                        </Box>

                                                      

                                                        <Stack
                                                            direction="row"
                                                            spacing={0.7}
                                                            flexWrap="wrap"
                                                            useFlexGap
                                                            sx={{ mt: 1.2 }}
                                                        >
                                                            {item.size && (
                                                                <Chip
                                                                    label={`Size: ${item.size}`}
                                                                    size="small"
                                                                    sx={{
                                                                        bgcolor: '#F5F5F4',
                                                                        borderRadius: '6px',
                                                                        fontSize: { xs: 9, sm: 11 },
                                                                        height: { xs: 23, sm: 27 }
                                                                    }}
                                                                />
                                                            )}

                                                            {item.color?.name && (
                                                                <Chip
                                                                    label={`Color: ${item.color.name}`}
                                                                    size="small"
                                                                    sx={{
                                                                        bgcolor: '#F5F5F4',
                                                                        borderRadius: '6px',
                                                                        fontSize: { xs: 9, sm: 11 },
                                                                        height: { xs: 23, sm: 27 }
                                                                    }}
                                                                />
                                                            )}
                                                        </Stack>

                                                       

                                                        <Box
                                                            sx={{
                                                                mt: 'auto',
                                                                pt: { xs: 1.5, sm: 2 },
                                                                display: 'flex',
                                                                justifyContent: 'space-between',
                                                                alignItems: 'center',
                                                                gap: 1,
                                                                flexWrap: 'wrap'
                                                            }}
                                                        >

                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    border: '1px solid #E7E5E4',
                                                                    borderRadius: '50px',
                                                                    p: 0.3
                                                                }}
                                                            >
                                                                <IconButton
                                                                    size="small"
                                                                    onClick={() => decreaseQuantity(item.key)}
                                                                    sx={{
                                                                        width: { xs: 25, sm: 29 },
                                                                        height: { xs: 25, sm: 29 },
                                                                        color: '#292524'
                                                                    }}
                                                                >
                                                                    <Remove sx={{ fontSize: 15 }} />
                                                                </IconButton>

                                                                <Typography
                                                                    sx={{
                                                                        minWidth: 23,
                                                                        textAlign: 'center',
                                                                        fontSize: 13,
                                                                        fontWeight: 800
                                                                    }}
                                                                >
                                                                    {item.quantity}
                                                                </Typography>

                                                                <IconButton
                                                                    size="small"
                                                                    onClick={() => increaseQuantity(item.key)}
                                                                    sx={{
                                                                        width: { xs: 25, sm: 29 },
                                                                        height: { xs: 25, sm: 29 },
                                                                        color: '#292524'
                                                                    }}
                                                                >
                                                                    <Add sx={{ fontSize: 15 }} />
                                                                </IconButton>
                                                            </Box>

                                                            <Typography
                                                                sx={{
                                                                    fontSize: { xs: 12, sm: 16 },
                                                                    fontWeight: 900,
                                                                    whiteSpace: 'nowrap'
                                                                }}
                                                            >
                                                                {formatPrice(
                                                                    Number(product?.price || 0) * item.quantity,
                                                                    product?.currency || 'EUR'
                                                                )}
                                                            </Typography>

                                                        </Box>
                                                    </Box>
                                                </Box>
                                            </motion.div>
                                        )
                                    })}
                                </AnimatePresence>
                            </Stack>

                            

                            <Box
                                sx={{
                                    mt: 3,
                                    p: { xs: 2, sm: 2.5 },
                                    bgcolor: '#F0EFEC',
                                    borderRadius: '14px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2
                                }}
                            >
                                <LocalShippingOutlined sx={{ fontSize: 25, flexShrink: 0 }} />

                                <Box sx={{ minWidth: 0 }}>
                                    <Typography sx={{ fontSize: 13, fontWeight: 900 }}>
                                        Ready for your next move?
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: '#78716C', mt: 0.3 }}>
                                        Shipping details will be calculated at checkout.
                                    </Typography>
                                </Box>
                            </Box>

                        </Box>

                   

                        <Box
                            sx={{
                                position: { lg: 'sticky' },
                                top: 110,
                                width: '100%',
                                minWidth: 0,
                                boxSizing: 'border-box',
                                bgcolor: '#fff',
                                border: '1px solid #E7E5E4',
                                borderRadius: '20px',
                                p: { xs: 2.5, sm: 3 }
                            }}
                        >
                            <Typography sx={{ fontSize: 21, fontWeight: 900, mb: 3 }}>
                                Order Summary
                            </Typography>

                            <Stack spacing={2}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                                    <Typography sx={{ color: '#78716C', fontSize: 14 }}>
                                        Subtotal ({totalQuantity} items)
                                    </Typography>

                                    <Typography sx={{ fontWeight: 800, fontSize: 14 }}>
                                        {formatPrice(subtotal)}
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                                    <Typography sx={{ color: '#78716C', fontSize: 14 }}>
                                        Shipping
                                    </Typography>

                                    <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                                        Calculated at checkout
                                    </Typography>
                                </Box>

                                <Divider sx={{ borderColor: '#E7E5E4' }} />

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                                    <Typography sx={{ fontSize: 16, fontWeight: 900 }}>
                                        Total
                                    </Typography>

                                    <Typography sx={{ fontSize: 22, fontWeight: 900 }}>
                                        {formatPrice(subtotal)}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Button
                                fullWidth
                                disabled
                                endIcon={<ArrowForward />}
                                sx={{
                                    mt: 3,
                                    py: 1.8,
                                    bgcolor: '#111',
                                    color: '#fff',
                                    borderRadius: '50px',
                                    fontWeight: 900,
                                    fontSize: 14,
                                    textTransform: 'none',
                                    '&.Mui-disabled': {
                                        bgcolor: '#111',
                                        color: '#fff',
                                        opacity: 0.65
                                    }
                                }}
                            >
                                Checkout Coming Soon
                            </Button>

                            <Stack
                                direction="row"
                                justifyContent="center"
                                alignItems="center"
                                spacing={1}
                                sx={{ mt: 2.5 }}
                            >
                                <LockOutlined sx={{ fontSize: 15, color: '#78716C' }} />

                                <Typography sx={{ color: '#78716C', fontSize: 11 }}>
                                    Secure checkout
                                </Typography>
                            </Stack>
                        </Box>
                    </Box>
                )}

                {/* RECOMMENDATIONS */}

                <Box sx={{ mt: { xs: 8, md: 12 }, minWidth: 0 }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography
                            sx={{
                                fontSize: { xs: 23, md: 30 },
                                fontWeight: 900,
                                letterSpacing: '-1px'
                            }}
                        >
                            You Might Also Like
                        </Typography>

                        <Typography sx={{ color: '#78716C', fontSize: 13, mt: 0.5 }}>
                            More styles worth checking out.
                        </Typography>
                    </Box>

                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 7 }}>
                            <CircularProgress sx={{ color: '#111' }} />
                        </Box>
                    ) : (
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: 'repeat(2, minmax(0, 1fr))',
                                    md: 'repeat(4, minmax(0, 1fr))'
                                },
                                gap: { xs: 1.5, sm: 2.5 },
                                minWidth: 0
                            }}
                        >
                            {recommendations.map((product, index) => {
                                const image = getProductImage(product, product.colors?.[0])

                                return (
                                    <motion.div
                                        key={product.id || product.slug}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.08 }}
                                        style={{ minWidth: 0 }}
                                    >
                                        <Box
                                            component={Link}
                                            href={`/products/${product.slug}`}
                                            sx={{
                                                display: 'block',
                                                textDecoration: 'none',
                                                color: 'inherit',
                                                minWidth: 0
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    position: 'relative',
                                                    aspectRatio: '1 / 1',
                                                    bgcolor: '#F0EFEC',
                                                    borderRadius: '14px',
                                                    overflow: 'hidden',
                                                    mb: 1.5
                                                }}
                                            >
                                                {image && (
                                                    <Box
                                                        component="img"
                                                        src={image}
                                                        alt={product.title}
                                                        sx={{
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'contain',
                                                            p: 1,
                                                            transition: '.5s',
                                                            '&:hover': {
                                                                transform: 'scale(1.05)'
                                                            }
                                                        }}
                                                    />
                                                )}
                                            </Box>

                                            <Typography
                                                sx={{
                                                    fontSize: { xs: 12, sm: 14 },
                                                    fontWeight: 900,
                                                    overflowWrap: 'anywhere'
                                                }}
                                            >
                                                {product.title}
                                            </Typography>

                                            <Typography sx={{ fontSize: 12, color: '#78716C', mt: 0.3 }}>
                                                {product.subtitle || product.category}
                                            </Typography>

                                            <Typography sx={{ fontSize: 14, fontWeight: 900, mt: 1 }}>
                                                {formatPrice(product.price, product.currency || 'EUR')}
                                            </Typography>
                                        </Box>
                                    </motion.div>
                                )
                            })}
                        </Box>
                    )}
                </Box>

            </Container>
        </Box>
    )

}
