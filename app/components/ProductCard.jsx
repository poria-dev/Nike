
'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
    Box,
    Card,
    CardContent,
    CardMedia,
    Typography
} from '@mui/material'
import { motion } from "motion/react"


export default function ProductCard({ product }) {

    const images = [
        ...new Set([
            ...(product.gallery || []),
            ...(product.colors?.flatMap(color => color.images || []) || [])
        ])
    ].filter(Boolean)

    const [activeImage, setActiveImage] = useState(images[0] || '')

    return (
        <motion.div
            initial={{
                y: 100,
                opacity: 0
            }}
            whileInView={{
                y: 0,
                opacity: 1
            }}
            viewport={{
                once: true
            }}
            transition={{
                duration: 0.6,
                ease: 'easeOut'
            }}
            style={{
                height: '100%'
            }}
        >

            <Card
                elevation={0}
                sx={{
                    borderRadius: 0,
                    background: 'transparent',
                    height: '100%',
                    overflow: 'visible',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform .3s ease',
                    '&:hover': {
                        transform: 'translateY(-4px)'
                    }
                }}
            >



            
            

                <Link
                    href={`/product/${product.slug}`}
                    style={{
                        textDecoration: 'none',
                        display: 'block'
                    }}
                >
                    <Box
                        sx={{
                            width: '100%',
                            aspectRatio: '4 / 5',
                            overflow: 'hidden',
                            backgroundColor: '#F5F5F4',
                            position: 'relative',
                            borderRadius: '4px'
                        }}
                    >
                        <CardMedia
                            component="img"
                            image={activeImage}
                            alt={product.title}
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform .6s ease',
                                '&:hover': {
                                    transform: 'scale(1.045)'
                                }
                            }}
                        />
                    </Box>
                </Link>

                {images.length > 1 && (
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            mt: 1.5,
                            overflowX: 'auto',
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': {
                                display: 'none'
                            }
                        }}
                    >
                        {images.slice(1, 4).map((image, index) => (
                            <Box
                                key={image}
                                component="button"
                                type="button"
                                onMouseEnter={() => setActiveImage(image)}
                                onClick={() => setActiveImage(image)}
                                aria-label={`View ${product.title} image ${index + 2}`}
                                sx={{
                                    flexShrink: 0,
                                    width: { xs: 43, sm: 48, md: 52 },
                                    height: { xs: 43, sm: 48, md: 52 },
                                    padding: 0,
                                    border: activeImage === image
                                        ? '1.5px solid #292524'
                                        : '1px solid #E7E5E4',
                                    backgroundColor: '#F5F5F4',
                                    cursor: 'pointer',
                                    overflow: 'hidden',
                                    borderRadius: '3px',
                                    transition: 'all .2s ease',
                                    opacity: activeImage === image ? 1 : 0.75,
                                    '&:hover': {
                                        border: '1.5px solid #292524',
                                        opacity: 1
                                    }
                                }}
                            >
                                <Box
                                    component="img"
                                    src={image}
                                    alt={`${product.title} ${index + 2}`}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block'
                                    }}
                                />
                            </Box>
                        ))}
                    </Box>
                )}

                <CardContent
                    sx={{
                        px: 0,
                        pt: 2,
                        pb: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        flexGrow: 1
                    }}
                >

                    <Link
                        href={`/product/${product.slug}`}
                        style={{
                            textDecoration: 'none',
                            color: 'inherit',
                            width: '100%'
                        }}
                    >
                        <Typography
                            component="h3"
                            sx={{
                                fontSize: { xs: 14, sm: 15, md: 16 },
                                fontWeight: 700,
                                lineHeight: 1.5,
                                letterSpacing: '-0.35px',
                                color: '#292524',
                                transition: 'color .2s ease',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                '&:hover': {
                                    color: '#78716C'
                                }
                            }}
                        >
                            {product.title}
                        </Typography>
                    </Link>

                    <Typography
                        component="p"
                        sx={{
                            mt: 0.6,
                            fontSize: { xs: 11, sm: 12, md: 13 },
                            fontWeight: 400,
                            lineHeight: 1.7,
                            letterSpacing: '0.1px',
                            color: '#78716C',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            minHeight: '2.8em'
                        }}
                    >
                        {product.subtitle}
                    </Typography>

                    <Box
                        sx={{
                            mt: 'auto',
                            pt: 1.5,
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}
                    >
                        <Typography
                            component="span"
                            sx={{
                                fontSize: { xs: 14, sm: 15, md: 16 },
                                fontWeight: 800,
                                letterSpacing: '-0.3px',
                                color: '#292524',
                                fontVariantNumeric: 'tabular-nums'
                            }}
                        >
                            ${product.price}
                        </Typography>

                        <Typography
                            component="span"
                            sx={{
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: 1,
                                color: '#A8A29E',
                                textTransform: 'uppercase'
                            }}
                        >
                            Nike
                        </Typography>
                    </Box>

                </CardContent>

            </Card>
        </motion.div>
    )
}
