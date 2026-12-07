"use client"
import { Box, Button, Card, CardMedia, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { easeInOut, motion } from "motion/react"
import Link from 'next/link'
export default function CardHomePart3() {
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
                mb: { xs: 7, md: 12 }
            }}>

                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(1fr)'
                    },
                    gap: { xs: 2.5, md: 3 }
                }}>
                    {status && status.slice(7, 8).map((val) => {
                        return (
                            <Card
                                key={val.id}
                                sx={{
                                    position: 'relative',
                                    overflow: 'hidden',
                                    height: { xs: '520px', sm: '580px', md: '650px', lg: '800px' },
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
                                        src="/b.png"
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
                                        inset: 0,
                                        zIndex: 2,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'end',
                                        alignItems: 'center',
                                        textAlign: 'center',
                                        px: 2,
                                        pb: 8
                                    }}>
                                        <Typography sx={{
                                            color: '#fff',
                                            fontSize: { xs: '14px', md: '17px' },
                                            fontWeight: 600,
                                            mb: 2,
                                            letterSpacing: '0.2px'
                                        }}>
                                            Nike Winter Essentials
                                        </Typography>

                                        <Typography
                                            component="h2"
                                            sx={{
                                                color: '#fff',
                                                fontSize: {
                                                    xs: 'clamp(2rem, 13vw, 3rem)',
                                                    sm: 'clamp(5rem, 10vw, 8rem)',
                                                    md: 'clamp(5rem, 10vw, 5rem)'
                                                },
                                                fontWeight: 900,
                                                lineHeight: 0.82,
                                                letterSpacing: '-0.065em',
                                                textTransform: 'uppercase',
                                                mb: 3,
                                                fontFamily: 'Arial Black, Impact, sans-serif'
                                            }}
                                        >
                                            OUTPACE
                                            <br />
                                            THE RAIN
                                        </Typography>

                                        <Box sx={{
                                            display: 'flex',
                                            gap: 1.5,
                                            flexWrap: 'wrap',
                                            justifyContent: 'center'
                                        }}>
                                            <Button
                                                variant="contained"
                                                sx={{
                                                    bgcolor: '#fff',
                                                    color: '#111',
                                                    borderRadius: '30px',
                                                    px: 3.5,
                                                    py: 1.3,
                                                    fontWeight: 700,
                                                    textTransform: 'none',
                                                    '&:hover': {
                                                        bgcolor: '#ddd'
                                                    }
                                                }}
                                            >
                                                <Link href={"category" + "/" + val.category}>Shop Adults</Link>
                                            </Button>

                                            <Button
                                                variant="contained"
                                                sx={{
                                                    bgcolor: '#fff',
                                                    color: '#111',
                                                    borderRadius: '30px',
                                                    px: 3.5,
                                                    py: 1.3,
                                                    fontWeight: 700,
                                                    textTransform: 'none',
                                                    '&:hover': {
                                                        bgcolor: '#ddd'
                                                    }
                                                }}
                                            >
                                                <Link href={"category" + "/" + val.slug}>Shop Kids</Link>

                                            </Button>
                                        </Box>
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
