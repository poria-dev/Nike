"use client"
import { Box, Button, Card, CardMedia, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { easeInOut, motion } from "motion/react"
import Link from 'next/link'
export default function CardHomePart2() {
    const [status, setStatus] = useState(null)
    useEffect(() => {

        fetch(`https://6b07f6b058419b87a438eefe.mockapi.io/Card`).then(res => res.json())
            .then((data) => {
                setStatus(data)
            })

    }, [])

    return (
        <motion.div

            initial={{
                y: 200,
                opacity: 0,

            }}

            whileInView={{
                y: 0,
                opacity: 1,

            }}

            transition={{
                duration: 0.7,

            }}

            viewport={{
                once: true
            }}

        >
            <Box sx={{
                width: '100%',
                px: { md: 5, lg: 7 },
                mt: { xs: 5, md: 9 },
                mb: { xs: 3, md: 3 }
            }}>

                <Box sx={{ mb: { xs: 3, md: 4 } }}>
                    <Typography
                        variant='h3'
                        sx={{
                            fontWeight: 800,
                            letterSpacing: '-1px',
                            fontSize: { xs: '1.35rem', sm: '1.7rem', md: '2rem' },
                            color: '#111',
                            textTransform: 'uppercase',
                            px: 1
                        }}
                    >
                        Discover More of Nike
                    </Typography>

                    <Typography sx={{
                        color: '#777',
                        mt: 1,
                        fontSize: { xs: '12px', md: '14px' },
                        px: 1
                    }}>
                        Discover more of Nike Black Friday
                    </Typography>
                </Box>

                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, minmax(0, 1fr))'
                    },
                    gap: { xs: 2.5, md: 3 }
                }}>
                    {status && status.slice(3, 7).map((val) => {
                        return (
                            <Card
                                key={val.id}
                                sx={{
                                    position: 'relative',
                                    overflow: 'hidden',
                                    height: { xs: '520px', sm: '580px', md: '650px', lg: '720px' },
                                    borderRadius: '3px',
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
                                    width: '100%',
                                    height: '100%'
                                }}>
                                    <Image
                                        src={val.avatar}
                                        alt={val.id}
                                        fill
                                        sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 50vw"
                                        quality={100}
                                        style={{
                                            objectFit: 'cover',
                                            objectPosition: 'center',
                                            transition: 'transform 0.8s ease'
                                        }}
                                    />

                                    <Box sx={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.08) 45%, transparent 70%)',
                                        zIndex: 1
                                    }} />

                                    <Box sx={{
                                        position: 'absolute',
                                        bottom: { xs: 24, md: 35 },
                                        left: { xs: 22, md: 32 },
                                        right: 2,
                                        zIndex: 2
                                    }}>
                                        <Typography sx={{
                                            color: '#fff',
                                            fontSize: '11px',
                                            fontWeight: 700,
                                            mb: 1.5,
                                            letterSpacing: '2px'
                                        }}>
                                            NIKE COLLECTION
                                        </Typography>

                                        <Typography sx={{
                                            color: '#fff',
                                            fontSize: { xs: '25px', sm: '27px', md: '32px' },
                                            fontWeight: 900,
                                            mb: 2.5,
                                            lineHeight: 1.15
                                        }}>
                                            {val.createdAt}
                                        </Typography>

                                        <Button
                                            className="shop-button"
                                            variant="contained"
                                            sx={{
                                                borderRadius: '30px',
                                                backgroundColor: '#fff',
                                                color: '#111',
                                                fontWeight: 700,
                                                fontSize: '13px',
                                                px: 3.5,
                                                py: 1.3,
                                                textTransform: 'none',
                                                transition: 'all 0.3s ease',
                                                boxShadow: 'none',

                                                '&:hover': {
                                                    backgroundColor: '#e5e5e5',
                                                    boxShadow: 'none'
                                                }
                                            }}
                                        >
                                            <Link href={"category" + "/" + val.category}>Shop Now</Link>
                                        </Button>
                                    </Box>
                                </CardMedia>
                            </Card>
                        )
                    })}
                </Box>
            </Box>
        </motion.div>
    )
}
