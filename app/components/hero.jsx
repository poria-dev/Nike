
"use client"

import Image from 'next/image'
import React from 'react'
import { Box, Typography, Button } from '@mui/material'
import Link from 'next/link'

export default function Hero() {
    return (
        <Box sx={{
            position: 'relative',
            width: '100%',
            height: { xs: 600, sm: 500, md: 820 },
            overflow: 'hidden'
        }}>
            <Image
                src="/org.avif"
                alt="Sports Collection"
                fill
                priority
                quality={100}
                sizes="100vw"
                style={{
                    objectFit: 'cover',
                    objectPosition: 'center'
                }}
            />

            <Box sx={{
                position: 'absolute',
                inset: 0,
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: '#fff',
                px: 2
            }}>
                <Typography sx={{
                    fontSize: { xs: 14, md: 16 },
                    fontWeight: 600,
                    mb: 1.5
                }}>
                    New Season Collection
                </Typography>

                <Typography
                    variant="h3"
                    sx={{
                        fontSize: {
                            xs: '2.5rem',
                            sm: '3.75rem',
                            md: '6rem'
                        },
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        letterSpacing: '-2px',
                        lineHeight: 1.1
                    }}
                >
                    UP TO 30% OFF
                </Typography>

                <Typography sx={{
                    mt: 2,
                    fontSize: { xs: 14, md: 18 }
                }}>
                    New styles added.
                </Typography>

                <Button href="/category/all"
                    variant="contained"
                    sx={{
                        mt: 3,
                        px: 4,
                        py: 1.5,
                        borderRadius: '50px',
                        bgcolor: '#fff',
                        color: '#000',
                        fontSize: 14,
                        fontWeight: 700,
                        textTransform: 'none',
                        boxShadow: 'none',
                        transition: '.25s',
                        '&:hover': {
                            bgcolor: '#e5e5e5',
                            transform: 'scale(1.05)',
                            boxShadow: 'none'
                        }
                    }}
                >
                    Shop Now
                </Button>
            </Box>
        </Box>
    )
}
