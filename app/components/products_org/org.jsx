
'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import useCartStore from '@/app/store/Cardstore'
import {
    Box,
    Stack,
    Typography,
    Button,
    Divider,
    Chip,
    IconButton
} from '@mui/material'

import {
    FavoriteBorder,
    ShoppingBagOutlined,
    ChevronLeft,
    ChevronRight
} from '@mui/icons-material'

import { motion, AnimatePresence } from 'motion/react'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

export default function Org({ temp, products = [] }) {
    const addToCart = useCartStore(state => state.addToCart)
    const swiperRef = useRef(null)

    const [activeImage, setActiveImage] = useState(0)
    const [selectedColor, setSelectedColor] = useState(0)
    const [selectedSize, setSelectedSize] = useState(null)
    const [favorite, setFavorite] = useState(false)
    const [added, setAdded] = useState(false)
    const [sizeError, setSizeError] = useState(false)

    const images = [
        ...new Set([
            ...(temp.gallery || []),
            ...(temp.colors || []).flatMap(color => color.images || [])
        ])
    ]

    if (images.length === 1) {
        images.push(images[0], images[0])
    }

    const recommendedProducts = products
        .filter(product => product.slug !== temp.slug)
        .slice(0, 4)

    const getProductImage = product => {
        return product.gallery?.[0] || product.colors?.[0]?.images?.[0] || ''
    }

    const goToImage = index => {
        swiperRef.current?.slideTo(index)
        setActiveImage(index)
    }

    const formatPrice = price => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: temp.currency || 'EUR'
        }).format(price)
    }

    const handleAddToCart = () => {
        if (!selectedSize && temp.sizes?.length) {
            setSizeError(true)
            return
        }

        const selectedColorValue = temp.colors?.[selectedColor] || null

        const imageElement = document.querySelector(
            '[data-product-main-image="true"]'
        )

        const rect = imageElement?.getBoundingClientRect()

        addToCart(temp, selectedSize, selectedColorValue)

        setAdded(true)
        setSizeError(false)

        setTimeout(() => {
            setAdded(false)
        }, 1800)

        if (rect && images[activeImage]) {
            window.dispatchEvent(
                new CustomEvent('cart-fly', {
                    detail: {
                        image: images[activeImage],
                        rect: {
                            left: rect.left,
                            top: rect.top,
                            width: rect.width,
                            height: rect.height
                        }
                    }
                })
            )
        }
    }

    return (
        <Box
            sx={{
                width: '100%',
                bgcolor: '#FAFAF9',
                minHeight: '100vh',
                pt: { xs: '88px', md: '112px' },
                pb: 10,
                overflow: 'hidden'
            }}
        >

            <Box
                sx={{
                    maxWidth: '1600px',
                    mx: 'auto',
                    px: { xs: 2, md: 5, lg: 8 },
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: 'minmax(0, 1.55fr) minmax(350px, .75fr)'
                    },
                    gap: { xs: 4, md: 6, lg: 9 },
                    alignItems: 'start'
                }}
            >

                <Box
                    sx={{
                        width: '100%',
                        minWidth: 0,
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            md: 'minmax(0, 1fr) 82px'
                        },
                        gap: { xs: 1.5, md: 1.5 },
                        alignItems: 'start'
                    }}
                >

                    <Box
                        sx={{
                            width: '100%',
                            minWidth: 0,
                            position: 'relative',
                            overflow: 'hidden',
                            borderRadius: { xs: 2, md: 3 }
                        }}
                    >

                        <Swiper
                            modules={[Pagination]}
                            onSwiper={swiper => swiperRef.current = swiper}
                            onSlideChange={swiper => setActiveImage(swiper.realIndex)}
                            slidesPerView={1.2}
                            spaceBetween={0}
                            pagination={{
                                clickable: true,
                                dynamicBullets: true
                            }}
                            style={{
                                width: '100%',
                                paddingBottom: '30px'
                            }}
                        >

                            {images.map((image, index) => (

                                <SwiperSlide key={`${image}-${index}`}>

                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            scale: 0.97
                                        }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1
                                        }}
                                        transition={{
                                            duration: 0.55,
                                            ease: [0.22, 1, 0.36, 1]
                                        }}
                                    >

                                        <Box
                                            component="img"
                                            src={image}
                                            alt={`${temp.title} - ${index + 1}`}
                                            data-product-main-image={index === activeImage ? 'true' : undefined}
                                            sx={{
                                                width: '100%',
                                                display: 'block',
                                                aspectRatio: '4 / 5',
                                                objectFit: 'cover',
                                                borderRadius: 2,
                                                bgcolor: '#F0EFED'
                                            }}
                                        />

                                    </motion.div>

                                </SwiperSlide>

                            ))}

                        </Swiper>

                        <IconButton
                            onClick={() => swiperRef.current?.slidePrev()}
                            sx={{
                                position: 'absolute',
                                left: 14,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 5,
                                bgcolor: 'rgba(255,255,255,.85)',
                                backdropFilter: 'blur(12px)',
                                boxShadow: '0 4px 20px rgba(0,0,0,.08)',
                                '&:hover': {
                                    bgcolor: '#fff',
                                    transform: 'translateY(-50%) scale(1.08)'
                                },
                                transition: '.25s',
                                display: { xs: 'none', md: 'flex' }
                            }}
                        >
                            <ChevronLeft />
                        </IconButton>

                        <IconButton
                            onClick={() => swiperRef.current?.slideNext()}
                            sx={{
                                position: 'absolute',
                                right: 14,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 5,
                                bgcolor: 'rgba(255,255,255,.85)',
                                backdropFilter: 'blur(12px)',
                                boxShadow: '0 4px 20px rgba(0,0,0,.08)',
                                '&:hover': {
                                    bgcolor: '#fff',
                                    transform: 'translateY(-50%) scale(1.08)'
                                },
                                transition: '.25s',
                                display: { xs: 'none', md: 'flex' }
                            }}
                        >
                            <ChevronRight />
                        </IconButton>

                    </Box>

                    <Stack
                        direction={{ xs: 'row', md: 'column' }}
                        spacing={1.2}
                        sx={{
                            width: '100%',
                            maxHeight: { md: '520px' },
                            overflowX: { xs: 'auto', md: 'hidden' },
                            overflowY: { xs: 'hidden', md: 'auto' },
                            order: { xs: 2, md: 1 },
                            alignItems: 'center',
                            justifyContent: {
                                xs: 'flex-start',
                                md: 'flex-start'
                            },
                            pb: { xs: 1, md: 0 },
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': {
                                display: 'none'
                            }
                        }}
                    >

                        {images.map((image, index) => (

                            <Box
                                key={`${image}-thumb-${index}`}
                                onClick={() => goToImage(index)}
                                sx={{
                                    position: 'relative',
                                    flexShrink: 0,
                                    width: {
                                        xs: 66,
                                        sm: 76,
                                        md: 82
                                    },
                                    height: {
                                        xs: 82,
                                        sm: 95,
                                        md: 102
                                    },
                                    borderRadius: 1.5,
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    bgcolor: '#F0EFED',
                                    opacity: activeImage === index ? 1 : 0.65,
                                    transition: '.3s',
                                    '&:hover': {
                                        opacity: 1
                                    }
                                }}
                            >

                                <Box
                                    component="img"
                                    src={image}
                                    alt={`${temp.title} thumbnail ${index + 1}`}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block'
                                    }}
                                />

                                <AnimatePresence>
                                    {activeImage === index && (

                                        <motion.div
                                            layoutId="active-product-thumbnail"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{
                                                duration: 0.3,
                                                ease: 'easeInOut'
                                            }}
                                            style={{
                                                position: 'absolute',
                                                inset: 0,
                                                border: '2px solid #111',
                                                borderRadius: '6px',
                                                pointerEvents: 'none'
                                            }}
                                        />

                                    )}
                                </AnimatePresence>

                            </Box>

                        ))}

                    </Stack>

                </Box>

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 28
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                >

                    <Stack
                        spacing={2.5}
                        sx={{
                            position: { md: 'sticky' },
                            top: { md: '120px' },
                            width: '100%'
                        }}
                    >

                        <Stack direction="row" spacing={1} flexWrap="wrap">

                            {temp.isNew && (
                                <Chip
                                    label="Just In"
                                    size="small"
                                    sx={{
                                        bgcolor: '#E5F4E8',
                                        color: '#24733B',
                                        fontWeight: 600,
                                        borderRadius: 1
                                    }}
                                />
                            )}

                            {temp.isBestSeller && (
                                <Chip
                                    label="Best Seller"
                                    size="small"
                                    sx={{
                                        bgcolor: '#F0EFED',
                                        color: '#111',
                                        fontWeight: 600,
                                        borderRadius: 1
                                    }}
                                />
                            )}

                        </Stack>

                        <Box>

                            <Typography
                                sx={{
                                    fontSize: {
                                        xs: 27,
                                        md: 32,
                                        lg: 36
                                    },
                                    fontWeight: 700,
                                    letterSpacing: '-1.2px',
                                    lineHeight: 1.15,
                                    color: '#111'
                                }}
                            >
                                {temp.title}
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 1,
                                    fontSize: 15,
                                    color: '#777'
                                }}
                            >
                                {temp.subtitle || temp.category}
                            </Typography>

                        </Box>

                        <Stack direction="row" alignItems="center" spacing={1.5}>

                            <Typography
                                sx={{
                                    fontSize: 21,
                                    fontWeight: 700,
                                    color: '#111'
                                }}
                            >
                                {formatPrice(temp.price)}
                            </Typography>

                            {temp.oldPrice && (

                                <Typography
                                    sx={{
                                        fontSize: 16,
                                        color: '#999',
                                        textDecoration: 'line-through'
                                    }}
                                >
                                    {formatPrice(temp.oldPrice)}
                                </Typography>

                            )}

                        </Stack>

                        <Divider sx={{ borderColor: '#E7E5E4' }} />

                        {temp.colors?.length > 0 && (

                            <Box>

                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 700,
                                        mb: 1.5
                                    }}
                                >
                                    Select Color
                                </Typography>

                                <Stack direction="row" spacing={1.5} flexWrap="wrap">

                                    {temp.colors.map((color, index) => (

                                        <Box
                                            key={color.id || index}
                                            onClick={() => {
                                                setSelectedColor(index)
                                                if (color.images?.length) {
                                                    goToImage(0)
                                                }
                                            }}
                                            sx={{
                                                width: 34,
                                                height: 34,
                                                borderRadius: '50%',
                                                bgcolor: color.hex || '#ddd',
                                                cursor: 'pointer',
                                                border: selectedColor === index
                                                    ? '2px solid #111'
                                                    : '1px solid #ddd',
                                                outline: selectedColor === index
                                                    ? '2px solid #FAFAF9'
                                                    : 'none',
                                                outlineOffset: '-4px',
                                                transition: '.25s',
                                                '&:hover': {
                                                    transform: 'scale(1.12)'
                                                }
                                            }}
                                            title={color.name}
                                        />

                                    ))}

                                </Stack>

                                {temp.colors[selectedColor]?.name && (
                                    <Typography
                                        sx={{
                                            mt: 1,
                                            fontSize: 13,
                                            color: '#777'
                                        }}
                                    >
                                        {temp.colors[selectedColor].name}
                                    </Typography>
                                )}

                            </Box>

                        )}

                        {temp.sizes?.length > 0 && (

                            <Box>

                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    mb={1.5}
                                >

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            fontWeight: 700
                                        }}
                                    >
                                        Select Size
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: '#777',
                                            cursor: 'pointer',
                                            textDecoration: 'underline'
                                        }}
                                    >
                                        Size Guide
                                    </Typography>

                                </Stack>

                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(3, 1fr)',
                                        gap: 1
                                    }}
                                >

                                    {temp.sizes.map((size, index) => (

                                        <Button
                                            key={index}
                                            onClick={() => {
                                                setSelectedSize(size)
                                                setSizeError(false)
                                            }}
                                            variant="outlined"
                                            sx={{
                                                minHeight: 46,
                                                borderRadius: 1.5,
                                                borderColor: selectedSize === size
                                                    ? '#111'
                                                    : '#E7E5E4',
                                                bgcolor: selectedSize === size
                                                    ? '#111'
                                                    : 'transparent',
                                                color: selectedSize === size
                                                    ? '#fff'
                                                    : '#111',
                                                fontSize: 13,
                                                fontWeight: 600,
                                                '&:hover': {
                                                    borderColor: '#111',
                                                    bgcolor: selectedSize === size
                                                        ? '#222'
                                                        : '#F0EFED'
                                                }
                                            }}
                                        >
                                            {size}
                                        </Button>

                                    ))}

                                </Box>

                                <AnimatePresence>
                                    {sizeError && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -5 }}
                                        >
                                            <Typography
                                                sx={{
                                                    mt: 1,
                                                    color: '#D32F2F',
                                                    fontSize: 12,
                                                    fontWeight: 600
                                                }}
                                            >
                                                Please select a size before adding to bag.
                                            </Typography>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                            </Box>

                        )}

                        <Button
                            fullWidth
                            onClick={handleAddToCart}
                            startIcon={<ShoppingBagOutlined />}
                            sx={{
                                mt: 1,
                                py: 2,
                                borderRadius: 50,
                                bgcolor: added ? '#24733B' : '#111',
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: 15,
                                textTransform: 'none',
                                transition: '.3s',
                                '&:hover': {
                                    bgcolor: added ? '#1D6030' : '#333',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 10px 25px rgba(0,0,0,.12)'
                                }
                            }}
                        >
                            {added ? 'Added to Bag ✓' : 'Add to Bag'}
                        </Button>

                        <Button
                            fullWidth
                            onClick={() => setFavorite(!favorite)}
                            endIcon={
                                <FavoriteBorder
                                    sx={{
                                        color: favorite ? '#e53935' : '#111'
                                    }}
                                />
                            }
                            sx={{
                                py: 1.8,
                                borderRadius: 50,
                                border: '1px solid #D6D3D1',
                                color: '#111',
                                fontWeight: 600,
                                textTransform: 'none',
                                '&:hover': {
                                    borderColor: '#111',
                                    bgcolor: '#F0EFED'
                                }
                            }}
                        >
                            {favorite ? 'Added to Favorites' : 'Add to Favorites'}
                        </Button>

                        <Divider sx={{ borderColor: '#E7E5E4' }} />

                        <Box>

                            <Typography
                                sx={{
                                    fontSize: 16,
                                    fontWeight: 700,
                                    mb: 1
                                }}
                            >
                                Product Details
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    lineHeight: 1.9,
                                    color: '#666',
                                    whiteSpace: 'pre-line'
                                }}
                            >
                                {temp.description || 'Designed for everyday comfort and performance.'}
                            </Typography>

                        </Box>

                    </Stack>

                </motion.div>

            </Box>

            {
                recommendedProducts.length > 0 && (

                    <Box
                        sx={{
                            maxWidth: '1600px',
                            mx: 'auto',
                            px: { xs: 2, md: 5, lg: 8 },
                            mt: { xs: 9, md: 14 }
                        }}
                    >

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={4}
                        >

                            <Typography
                                sx={{
                                    fontSize: {
                                        xs: 23,
                                        md: 30
                                    },
                                    fontWeight: 700,
                                    letterSpacing: '-.8px'
                                }}
                            >
                                You Might Also Like
                            </Typography>

                        </Stack>

                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: 'repeat(2, minmax(0, 1fr))',
                                    md: 'repeat(4, minmax(0, 1fr))'
                                },
                                gap: {
                                    xs: 1.5,
                                    md: 3
                                }
                            }}
                        >

                            {recommendedProducts.map((product, index) => (

                                <motion.div
                                    key={product.id}
                                    initial={{
                                        opacity: 0,
                                        y: 35
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.15
                                    }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.1,
                                        ease: [0.22, 1, 0.36, 1]
                                    }}
                                    whileHover={{
                                        y: -7
                                    }}
                                >

                                    <Box
                                        component={Link}
                                        href={`/products/${product.slug}`}
                                        sx={{
                                            display: 'block',
                                            textDecoration: 'none',
                                            color: '#111'
                                        }}
                                    >

                                        <Box
                                            sx={{
                                                overflow: 'hidden',
                                                borderRadius: 2,
                                                bgcolor: '#F0EFED'
                                            }}
                                        >

                                            <Box
                                                component="img"
                                                src={getProductImage(product)}
                                                alt={product.title}
                                                sx={{
                                                    width: '100%',
                                                    display: 'block',
                                                    aspectRatio: '4 / 5',
                                                    objectFit: 'cover',
                                                    transition: '.6s',
                                                    '&:hover': {
                                                        transform: 'scale(1.045)'
                                                    }
                                                }}
                                            />

                                        </Box>

                                        <Stack spacing={0.6} sx={{ mt: 1.5 }}>

                                            <Typography
                                                sx={{
                                                    fontSize: {
                                                        xs: 13,
                                                        md: 15
                                                    },
                                                    fontWeight: 700
                                                }}
                                            >
                                                {product.title}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 12,
                                                    color: '#888'
                                                }}
                                            >
                                                {product.subtitle || product.category}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 14,
                                                    fontWeight: 700,
                                                    mt: 0.5
                                                }}
                                            >
                                                {new Intl.NumberFormat('en-US', {
                                                    style: 'currency',
                                                    currency: product.currency || 'EUR'
                                                }).format(product.price)}
                                            </Typography>

                                        </Stack>

                                    </Box>

                                </motion.div>

                            ))}

                        </Box>

                    </Box>

                )
            }

        </Box >
    )
}
