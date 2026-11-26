"use client"
import { Box, Button, Card, CardMedia, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { easeInOut, motion } from "motion/react"

export default function CardHome() {

    const [status, setStatus] = useState(null)
    useEffect(() => {
        fetch(`https://6b07f6b058419b87a438eefe.mockapi.io/Card`).then(res => res.json()).then((data) => {
            setStatus(data)
        })
    }, [])

    return (
        <Box sx={{ width: '100%', px: { xs: 2, md: 5 }, mt: { xs: 6, md: 10 }, mb: 10 }}>

            <Box sx={{ mb: 4 }}>
                <Typography
                    variant='h3'
                    sx={{
                        fontWeight: 900,
                        letterSpacing: '-2px',
                        fontSize: { xs: '2rem', md: '3.2rem' },
                        color: '#111',
                        textTransform: 'uppercase'
                    }}
                >
                    Shop Nike Black Friday Days
                </Typography>

                <Typography sx={{ color: '#777', mt: 1, fontSize: '14px' }}>
                    Discover the latest collections and exclusive offers.
                </Typography>
            </Box>

            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: 'repeat(3, 85%)',
                    sm: 'repeat(3, 1fr)'
                },
                gap: { xs: 2, md: 3 },
                overflowX: { xs: 'auto', sm: 'visible' },
                scrollSnapType: { xs: 'x mandatory', sm: 'none' },
                scrollBehavior: 'smooth',
                pb: 2,
                '&::-webkit-scrollbar': {
                    display: 'none'
                },
                scrollbarWidth: 'none'
            }}>
                {status && status.slice(0, 3).map((val, index) => {
                    return (
                        <motion.div

                            initial={{
                                y: -100,
                                opacity: 0
                            }}

                            whileInView={{
                                y: 0,
                                opacity: 1
                            }}

                            transition={{
                                duration: 0.3,
                                delay: index * 0.7000000
                            }}

                            viewport={{
                                once: true
                            }}

                        >
                            <Card
                                key={val.id}
                                sx={{
                                    minWidth: 0,
                                    scrollSnapAlign: 'start',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    borderRadius: '4px',
                                    boxShadow: 'none',
                                    background: '#f5f5f5',
                                    cursor: 'pointer',
                                    '&:hover img': {
                                        transform: 'scale(1.045)'
                                    },
                                    '&:hover .shop-button': {
                                        backgroundColor: '#fff',
                                        color: '#111'
                                    }
                                }}
                            >
                                <CardMedia sx={{
                                    position: 'relative',
                                    aspectRatio: { xs: '4 / 5', md: '3 / 4' }
                                }}>
                                    <Image
                                        src={val.avatar}
                                        alt={val.id}
                                        fill
                                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                                        quality={100}
                                        style={{
                                            objectFit: 'cover',
                                            transition: 'transform 0.7s ease'
                                        }}
                                    />

                                    <Box sx={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent 55%)',
                                        zIndex: 1
                                    }} />

                                    <Box sx={{
                                        position: 'absolute',
                                        bottom: { xs: 20, md: 28 },
                                        left: { xs: 18, md: 24 },
                                        right: 2,
                                        zIndex: 2
                                    }}>
                                        <Typography sx={{
                                            color: '#fff',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            mb: 1,
                                            letterSpacing: '1px'
                                        }}>
                                            NIKE COLLECTION
                                        </Typography>

                                        <Typography sx={{
                                            color: '#fff',
                                            fontSize: { xs: '23px', md: '27px' },
                                            fontWeight: 900,
                                            mb: 2
                                        }}>
                                            {val.createdAt}
                                        </Typography>

                                        <Button
                                            className="shop-button"
                                            variant="contained"
                                            sx={{
                                                borderRadius: '30px',
                                                backgroundColor: '#111',
                                                color: '#fff',
                                                fontWeight: 700,
                                                fontSize: '12px',
                                                px: 3,
                                                py: 1.2,
                                                textTransform: 'none',
                                                transition: 'all 0.3s ease',
                                                boxShadow: 'none'
                                            }}
                                        >
                                            Shop Now
                                        </Button>
                                    </Box>
                                </CardMedia>
                            </Card>
                        </motion.div>
                    )
                })}
            </Box>
        </Box>
    )
}
