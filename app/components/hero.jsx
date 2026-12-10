
"use client"

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

import {
    Box,
    Typography,
    Button,
    IconButton,
    CircularProgress,
    Rating,
    Chip,
    Stack,
    Tooltip
} from '@mui/material'

import {
    ArrowBack,
    ArrowForward,
    ArrowOutward,
    VolumeUp,
    VolumeOff,
    PlayArrow,
    Pause,
    FiberNew,
    LocalFireDepartment
} from '@mui/icons-material'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-fade'

const API = 'https://6b07f6b058419b87a438eefe.mockapi.io/Card'

const SLIDE_DELAY = 8500

export default function Hero() {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    const [activeIndex, setActiveIndex] = useState(0)
    const [muted, setMuted] = useState(true)
    const [isPlaying, setIsPlaying] = useState(true)

    const swiperRef = useRef(null)
    const sliderRef = useRef(null)

    useEffect(() => {

        const controller = new AbortController()

        const getProducts = async () => {

            try {

                setLoading(true)
                setError(false)

                const res = await fetch(API, {
                    signal: controller.signal,
                    cache: 'no-store'
                })

                if (!res.ok) throw new Error('Failed to fetch')

                const data = await res.json()

                const videos = Array.isArray(data)
                    ? data
                        .filter(item => item.video && item.mediaType === 'video')
                        .slice(-4)
                    : []

                setProducts(videos)

            } catch (err) {

                if (err.name !== 'AbortError') {
                    setError(true)
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false)
                }

            }

        }

        getProducts()

        return () => controller.abort()

    }, [])

    useEffect(() => {

        if (!products.length) return

        const videos = sliderRef.current?.querySelectorAll('video[data-slide-index]')

        videos?.forEach(video => {

            const videoIndex = Number(video.dataset.slideIndex)

            video.muted = muted

            if (videoIndex === activeIndex && isPlaying) {

                const playPromise = video.play()

                if (playPromise !== undefined) {
                    playPromise.catch(() => { })
                }

            } else {

                video.pause()

            }

        })

    }, [activeIndex, muted, isPlaying, products])

    const formatPrice = (price, currency = 'EUR') => {

        try {

            return new Intl.NumberFormat('en-IE', {
                style: 'currency',
                currency,
                maximumFractionDigits: 2
            }).format(Number(price))

        } catch {

            return `${price} ${currency}`

        }

    }

    if (loading) {

        return (
            <Box
                sx={{
                    minHeight: { xs: 650, md: 700 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: '#EAEAE6'
                }}
            >
                <CircularProgress sx={{ color: '#111' }} />
            </Box>
        )

    }

    if (error || !products.length) {

        return (
            <Box
                sx={{
                    minHeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: 2,
                    bgcolor: '#EAEAE6'
                }}
            >

                <Typography color="text.secondary">
                    Unable to load video campaigns.
                </Typography>

                <Button
                    onClick={() => window.location.reload()}
                    sx={{
                        bgcolor: '#111',
                        color: '#fff',
                        px: 4,
                        borderRadius: 0
                    }}
                >
                    Try Again
                </Button>

            </Box>
        )

    }

    return (

        <Box
            ref={sliderRef}
            sx={{
                width: '100%',
                pt: { xs: '110px', md: '25px' },
                pb: { xs: 2, md: 3 },
                px: { xs: 1, sm: 2, md: 3 },
                bgcolor: '#EAEAE6'
            }}
        >

            <Box
                sx={{
                    width: '100%',
                    maxWidth: 1600,
                    mx: 'auto',
                    position: 'relative'
                }}
            >

                <Swiper
                    modules={[Autoplay, EffectFade]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    slidesPerView={1}
                    speed={900}
                    loop={products.length > 1}
                    autoplay={{
                        delay: SLIDE_DELAY,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: false,
                        waitForTransition: false
                    }}
                    onSwiper={swiper => {

                        swiperRef.current = swiper
                        setActiveIndex(swiper.realIndex)

                        if (products.length > 1) {
                            swiper.autoplay.start()
                        }

                    }}
                    onSlideChange={swiper => {

                        setActiveIndex(swiper.realIndex)
                        setIsPlaying(true)

                    }}
                    style={{
                        width: '100%',
                        overflow: 'hidden'
                    }}
                >

                    {products.map((product, index) => (

                        <SwiperSlide key={product.id}>

                            <Box
                                sx={{
                                    width: '100%',
                                    height: {
                                        xs: 'min(720px, calc(100svh - 110px))',
                                        sm: 'min(780px, 80svh)',
                                        md: 'min(820px, 82svh)'
                                    },
                                    minHeight: {
                                        xs: 620,
                                        sm: 650,
                                        md: 650
                                    },
                                    position: 'relative',
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        md: 'minmax(340px, .82fr) minmax(0, 1.18fr)'
                                    },
                                    bgcolor: '#EAEAE6',
                                    overflow: 'hidden'
                                }}
                            >

                                <Box
                                    sx={{
                                        display: {
                                            xs: 'none',
                                            md: 'flex'
                                        },
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'flex-start',
                                        px: { md: 4, lg: 7, xl: 9 },
                                        pt: 4,
                                        pb: 9,
                                        bgcolor: '#EAEAE6',
                                        color: '#111',
                                        position: 'relative',
                                        zIndex: 2
                                    }}
                                >

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1}
                                        sx={{ mb: 3 }}
                                    >

                                        <Box
                                            sx={{
                                                width: 8,
                                                height: 8,
                                                bgcolor: '#111',
                                                borderRadius: '50%'
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: 10,
                                                fontWeight: 800,
                                                letterSpacing: 2.5,
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                color: '#444'
                                            }}
                                        >
                                            NIKE / THE NEW MOVEMENT
                                        </Typography>

                                    </Stack>

                                    {product.badge && (

                                        <Chip
                                            label={product.badge}
                                            icon={
                                                product.isBestSeller
                                                    ? <LocalFireDepartment />
                                                    : <FiberNew />
                                            }
                                            size="small"
                                            sx={{
                                                mb: 2.5,
                                                bgcolor: '#f5f5f5',
                                                color: '#111',
                                                fontWeight: 800,
                                                fontSize: 10,
                                                letterSpacing: 1,
                                                borderRadius: 1,
                                                '& .MuiChip-icon': {
                                                    color: '#111'
                                                }
                                            }}
                                        />

                                    )}

                                    <Typography
                                        component="h2"
                                        sx={{
                                            fontSize: {
                                                md: 'clamp(46px, 4.5vw, 72px)',
                                                lg: 'clamp(56px, 4.8vw, 82px)'
                                            },
                                            fontWeight: 1000,
                                            lineHeight: .95,
                                            letterSpacing: '-0.055em',
                                            color: '#111',
                                            textTransform: 'uppercase',
                                            fontFamily: 'Arial, Helvetica, sans-serif',
                                            overflowWrap: 'anywhere'
                                        }}
                                    >
                                        {product.title || product.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            mt: 2,
                                            fontSize: 20,
                                            fontWeight: 600,
                                            letterSpacing: '-.4px',
                                            color: '#333',
                                            fontFamily: 'Arial, Helvetica, sans-serif'
                                        }}
                                    >
                                        {product.subtitle}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            mt: 2,
                                            maxWidth: 390,
                                            fontSize: 13,
                                            fontWeight: 400,
                                            lineHeight: 1.9,
                                            letterSpacing: '.1px',
                                            color: '#666',
                                            fontFamily: 'Arial, Helvetica, sans-serif',
                                            whiteSpace: 'pre-line',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden'
                                        }}
                                    >
                                        {product.description}
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1}
                                        sx={{ mt: 2.5 }}
                                    >

                                        <Rating
                                            value={Number(product.rating) || 0}
                                            precision={0.1}
                                            readOnly
                                            size="small"
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                fontWeight: 800,
                                                color: '#111',
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            {Number(product.rating || 0).toFixed(1)}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 11,
                                                color: '#888',
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            ({product.reviews || 0} reviews)
                                        </Typography>

                                    </Stack>

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1.5}
                                        sx={{ mt: 2 }}
                                    >

                                        <Typography
                                            sx={{
                                                fontSize: 27,
                                                fontWeight: 900,
                                                letterSpacing: '-1px',
                                                color: '#111',
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            {formatPrice(product.price, product.currency)}
                                        </Typography>

                                        {product.oldPrice && (

                                            <Typography
                                                sx={{
                                                    fontSize: 14,
                                                    fontWeight: 500,
                                                    color: '#999',
                                                    textDecoration: 'line-through',
                                                    fontFamily: 'Arial, Helvetica, sans-serif'
                                                }}
                                            >
                                                {formatPrice(product.oldPrice, product.currency)}
                                            </Typography>

                                        )}

                                        {product.discount > 0 && (

                                            <Chip
                                                label={`${product.discount}% OFF`}
                                                size="small"
                                                sx={{
                                                    bgcolor: '#111',
                                                    color: '#fff',
                                                    fontWeight: 900,
                                                    fontSize: 10,
                                                    borderRadius: 1
                                                }}
                                            />

                                        )}

                                    </Stack>

                                    <Button
                                        component={Link}
                                        href={product.href || '/category/all'}
                                        endIcon={<ArrowOutward />}
                                        sx={{
                                            mt: 3,
                                            px: 3.5,
                                            py: 1.5,
                                            bgcolor: '#111',
                                            color: '#fff',
                                            borderRadius: 0,
                                            fontSize: 11,
                                            fontWeight: 900,
                                            letterSpacing: 1,
                                            fontFamily: 'Arial, Helvetica, sans-serif',
                                            '&:hover': {
                                                bgcolor: '#333',
                                                transform: 'translateY(-2px)'
                                            },
                                            transition: '.3s'
                                        }}
                                    >
                                        {product.buttonText || 'Explore Collection'}
                                    </Button>

                                    <Typography
                                        sx={{
                                            mt: 3,
                                            fontSize: 10,
                                            color: '#999',
                                            letterSpacing: 2,
                                            fontWeight: 700,
                                            fontFamily: 'Arial, Helvetica, sans-serif'
                                        }}
                                    >
                                        {product.collection || product.category}
                                    </Typography>

                                </Box>

                                <Box
                                    sx={{
                                        position: {
                                            xs: 'absolute',
                                            md: 'relative'
                                        },
                                        inset: {
                                            xs: 0,
                                            md: 'auto'
                                        },
                                        gridColumn: {
                                            md: 2
                                        },
                                        width: '100%',
                                        height: '100%',
                                        bgcolor: '#EAEAE6',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        overflow: 'hidden',
                                        zIndex: {
                                            xs: 0,
                                            md: 1
                                        }
                                    }}
                                >

                                    <Box
                                        component="video"
                                        data-slide-index={index}
                                        src={product.video}
                                        muted
                                        loop
                                        playsInline
                                        preload="auto"
                                        onError={event => {
                                            event.currentTarget.style.opacity = 0
                                        }}
                                        sx={{
                                            position: 'absolute',
                                            inset: 0,
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'contain',
                                            objectPosition: 'center',
                                            bgcolor: '#EAEAE6'
                                        }}
                                    />

                                    <Box
                                        sx={{
                                            display: {
                                                xs: 'block',
                                                md: 'none'
                                            },
                                            position: 'absolute',
                                            inset: 0,
                                            background: `
                                                linear-gradient(
                                                    0deg,
                                                    rgba(0,0,0,.88) 0%,
                                                    rgba(0,0,0,.58) 30%,
                                                    rgba(0,0,0,.12) 65%,
                                                    transparent 100%
                                                )
                                            `,
                                            zIndex: 1
                                        }}
                                    />

                                    <Stack
                                        direction="row"
                                        spacing={0.8}
                                        sx={{
                                            position: 'absolute',
                                            top: { xs: 12, md: 17 },
                                            right: { xs: 12, md: 20 },
                                            zIndex: 5,
                                            p: '4px',
                                            borderRadius: 10,
                                            bgcolor: {
                                                xs: 'rgba(0,0,0,.3)',
                                                md: 'rgba(245,245,245,.85)'
                                            },
                                            border: '1px solid rgba(120,120,120,.22)',
                                            backdropFilter: 'blur(12px)'
                                        }}
                                    >

                                        <Tooltip title={isPlaying ? 'Pause video' : 'Play video'}>
                                            <IconButton
                                                onClick={() => setIsPlaying(prev => !prev)}
                                                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                                                sx={{
                                                    width: { xs: 32, md: 36 },
                                                    height: { xs: 32, md: 36 },
                                                    color: {
                                                        xs: '#fff',
                                                        md: '#111'
                                                    },

                                                    '&:hover': {
                                                        bgcolor: 'rgba(128,128,128,.2)'
                                                    },

                                                }}
                                            >
                                                {isPlaying
                                                    ? <Pause sx={{ fontSize: { xs: 17, md: 19 } }} />
                                                    : <PlayArrow sx={{ fontSize: { xs: 19, md: 21 } }} />
                                                }
                                            </IconButton>
                                        </Tooltip>

                                        <Box
                                            sx={{
                                                width: '1px',
                                                alignSelf: 'center',
                                                height: 17,
                                                bgcolor: {
                                                    xs: 'rgba(255,255,255,.3)',
                                                    md: 'rgba(0,0,0,.16)'
                                                }
                                            }}
                                        />

                                        <Tooltip title={muted ? 'Unmute' : 'Mute'}>
                                            <IconButton
                                                onClick={() => setMuted(prev => !prev)}
                                                aria-label={muted ? 'Unmute video' : 'Mute video'}
                                                sx={{
                                                    width: { xs: 32, md: 36 },
                                                    height: { xs: 32, md: 36 },
                                                    color: {
                                                        xs: '#fff',
                                                        md: '#111'
                                                    },
                                                    '&:hover': {
                                                        bgcolor: 'rgba(128,128,128,.2)'
                                                    }
                                                }}
                                            >
                                                {muted
                                                    ? <VolumeOff sx={{ fontSize: { xs: 17, md: 19 } }} />
                                                    : <VolumeUp sx={{ fontSize: { xs: 17, md: 19 } }} />
                                                }
                                            </IconButton>
                                        </Tooltip>

                                    </Stack>

                                    <Box
                                        sx={{
                                            display: {
                                                xs: 'block',
                                                md: 'none'
                                            },
                                            position: 'absolute',
                                            left: 20,
                                            right: 20,
                                            bottom: 100,
                                            color: '#fff',
                                            zIndex: 3
                                        }}
                                    >

                                        <Typography
                                            sx={{
                                                fontSize: 10,
                                                letterSpacing: 2,
                                                fontWeight: 800,
                                                color: 'rgba(255,255,255,.75)',
                                                mb: 1.2,
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            {product.collection || product.category}
                                        </Typography>

                                        <Typography
                                            component="h2"
                                            sx={{
                                                fontSize: 'clamp(36px, 10vw, 54px)',
                                                fontWeight: 1000,
                                                lineHeight: .95,
                                                letterSpacing: '-0.055em',
                                                textTransform: 'uppercase',
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                overflowWrap: 'anywhere'
                                            }}
                                        >
                                            {product.title || product.name}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                mt: 1,
                                                fontSize: 15,
                                                fontWeight: 600,
                                                letterSpacing: '-.3px',
                                                color: 'rgba(255,255,255,.9)',
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            {product.subtitle}
                                        </Typography>

                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                            sx={{ mt: 1.5 }}
                                        >

                                            <Rating
                                                value={Number(product.rating) || 0}
                                                precision={0.1}
                                                readOnly
                                                size="small"
                                                sx={{
                                                    color: '#fff',
                                                    '& .MuiRating-iconEmpty': {
                                                        color: 'rgba(255,255,255,.35)'
                                                    }
                                                }}
                                            />

                                            <Typography
                                                sx={{
                                                    fontSize: 10,
                                                    fontWeight: 800,
                                                    fontFamily: 'Arial, Helvetica, sans-serif'
                                                }}
                                            >
                                                {Number(product.rating || 0).toFixed(1)}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 10,
                                                    color: 'rgba(255,255,255,.7)',
                                                    fontFamily: 'Arial, Helvetica, sans-serif'
                                                }}
                                            >
                                                ({product.reviews || 0})
                                            </Typography>

                                        </Stack>

                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1.2}
                                            sx={{ mt: 1.5 }}
                                        >

                                            <Typography
                                                sx={{
                                                    fontSize: 22,
                                                    fontWeight: 900,
                                                    letterSpacing: '-.7px',
                                                    fontFamily: 'Arial, Helvetica, sans-serif'
                                                }}
                                            >
                                                {formatPrice(product.price, product.currency)}
                                            </Typography>

                                            {product.oldPrice && (

                                                <Typography
                                                    sx={{
                                                        fontSize: 12,
                                                        color: 'rgba(255,255,255,.6)',
                                                        textDecoration: 'line-through',
                                                        fontFamily: 'Arial, Helvetica, sans-serif'
                                                    }}
                                                >
                                                    {formatPrice(product.oldPrice, product.currency)}
                                                </Typography>

                                            )}

                                            {product.discount > 0 && (

                                                <Typography
                                                    sx={{
                                                        fontSize: 10,
                                                        fontWeight: 900,
                                                        bgcolor: '#fff',
                                                        color: '#111',
                                                        px: 1,
                                                        py: .5
                                                    }}
                                                >
                                                    -{product.discount}%
                                                </Typography>

                                            )}

                                        </Stack>

                                        <Button
                                            component={Link}
                                            href={product.href || '/category/all'}
                                            endIcon={<ArrowOutward />}
                                            sx={{
                                                mt: 2,
                                                bgcolor: '#fff',
                                                color: '#111',
                                                px: 2.5,
                                                py: 1.1,
                                                borderRadius: 0,
                                                fontSize: 10,
                                                fontWeight: 900,
                                                letterSpacing: '.5px',
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                '&:hover': {
                                                    bgcolor: '#ddd'
                                                }
                                            }}
                                        >
                                            {product.buttonText || 'Explore Collection'}
                                        </Button>

                                    </Box>

                                </Box>

                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{
                                        position: 'absolute',
                                        left: { xs: 13, md: 28 },
                                        right: { xs: 13, md: 28 },
                                        bottom: { xs: 13, md: 18 },
                                        zIndex: 10,
                                        pointerEvents: 'none'
                                    }}
                                >

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={{ xs: 1, md: 1.5 }}
                                        sx={{
                                            pointerEvents: 'auto',
                                            color: {
                                                xs: '#fff',
                                                md: '#111'
                                            }
                                        }}
                                    >

                                        <Typography
                                            sx={{
                                                fontSize: { xs: 11, md: 13 },
                                                fontWeight: 900,
                                                fontVariantNumeric: 'tabular-nums',
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            {String(index + 1).padStart(2, '0')}
                                        </Typography>

                                        <Box
                                            sx={{
                                                width: { xs: 38, sm: 60, md: 95 },
                                                height: 2,
                                                bgcolor: {
                                                    xs: 'rgba(255,255,255,.4)',
                                                    md: 'rgba(0,0,0,.2)'
                                                },
                                                overflow: 'hidden'
                                            }}
                                        >

                                            <Box
                                                key={activeIndex}
                                                sx={{
                                                    width: '100%',
                                                    height: '100%',
                                                    bgcolor: {
                                                        xs: '#fff',
                                                        md: '#111'
                                                    },
                                                    transformOrigin: 'left',
                                                    animation: `heroProgress ${SLIDE_DELAY}ms linear forwards`,
                                                    '@keyframes heroProgress': {
                                                        from: {
                                                            transform: 'scaleX(0)'
                                                        },
                                                        to: {
                                                            transform: 'scaleX(1)'
                                                        }
                                                    }
                                                }}
                                            />

                                        </Box>

                                        <Typography
                                            sx={{
                                                fontSize: 9,
                                                fontWeight: 700,
                                                opacity: .65,
                                                fontVariantNumeric: 'tabular-nums',
                                                fontFamily: 'Arial, Helvetica, sans-serif'
                                            }}
                                        >
                                            {String(products.length).padStart(2, '0')}
                                        </Typography>

                                    </Stack>

                                    <Stack
                                        direction="row"
                                        spacing={{ xs: 0.7, md: 1 }}
                                        sx={{
                                            pointerEvents: 'auto',
                                            px: 5
                                        }}
                                    >

                                        <IconButton
                                            onClick={() => swiperRef.current?.slidePrev()}
                                            aria-label="Previous slide"
                                            sx={{
                                                width: { xs: 32, sm: 35, md: 42 },
                                                height: { xs: 32, sm: 35, md: 42 },
                                                color: {
                                                    xs: '#fff',
                                                    md: '#111'
                                                },
                                                border: '1px solid',
                                                borderColor: {
                                                    xs: 'rgba(255,255,255,.55)',
                                                    md: 'rgba(0,0,0,.22)'
                                                },
                                                bgcolor: {
                                                    xs: 'rgba(0,0,0,.22)',
                                                    md: 'rgba(255,255,255,.4)'
                                                },
                                                backdropFilter: 'blur(10px)',
                                                transition: '.25s',
                                                '&:hover': {
                                                    bgcolor: '#111',
                                                    color: '#fff',
                                                    borderColor: '#111'
                                                },
                                                '& svg': {
                                                    fontSize: { xs: 16, md: 19 }
                                                }
                                            }}
                                        >
                                            <ArrowBack />
                                        </IconButton>

                                        <IconButton
                                            onClick={() => swiperRef.current?.slideNext()}
                                            aria-label="Next slide"
                                            sx={{
                                                width: { xs: 32, sm: 35, md: 42 },
                                                height: { xs: 32, sm: 35, md: 42 },
                                                color: {
                                                    xs: '#fff',
                                                    md: '#111'
                                                },
                                                border: '1px solid',
                                                borderColor: {
                                                    xs: 'rgba(255,255,255,.55)',
                                                    md: 'rgba(0,0,0,.22)'
                                                },
                                                bgcolor: {
                                                    xs: 'rgba(0,0,0,.22)',
                                                    md: 'rgba(255,255,255,.4)'
                                                },
                                                backdropFilter: 'blur(10px)',
                                                transition: '.25s',
                                                '&:hover': {
                                                    bgcolor: '#111',
                                                    color: '#fff',
                                                    borderColor: '#111'
                                                },
                                                '& svg': {
                                                    fontSize: { xs: 16, md: 19 }
                                                }
                                            }}
                                        >
                                            <ArrowForward />
                                        </IconButton>

                                    </Stack>

                                </Stack>

                            </Box>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </Box>

        </Box>

    )

}
