
"use client"
import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { motion } from "motion/react"
import Link from 'next/link'

export default function ShopIcons() {
    const [status, setStatus] = useState(null)

    useEffect(() => {
        fetch(`https://6b07f6b058419b87a438eefe.mockapi.io/Card`)
            .then(res => res.json())
            .then((data) => {
                setStatus(data)
            })
    }, [])

    return (
        <Box
            sx={{
                width: '80%',
                px: { xs: 2, md: 10 },
                mx: "auto",
                textAlign: 'center',
            }}
        >
            <Typography
                sx={{
                    fontSize: { xs: 35, sm: 40, md: 60 },
                    fontWeight: 900,
                    textAlign: 'center',
                    mb: { xs: 4, md: 6 },
                    letterSpacing: '-3px',
                }}
            >
                SHOP OUR ICONS
            </Typography>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(3, 1fr)',
                        sm: 'repeat(4, 1fr)',
                        md: 'repeat(5, 1fr)',
                        lg: 'repeat(8, 1fr)',
                    },
                    justifyItems: 'center',
                    alignItems: 'center',
                    gap: { xs: 3, md: 4 },
                }}
            >
                {status && status.slice(9, 25).map((val, index) => (
                    <motion.div
                        key={val.id}
                        initial={{
                            y: 40,
                            opacity: 0
                        }}
                        whileInView={{
                            y: 0,
                            opacity: 1
                        }}
                        viewport={{
                            once: true,
                            amount: 0.3
                        }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.09999,
                            ease: "easeOut"
                        }}
                        style={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                        }}
                    >
                        <Box
                            sx={{
                                position: 'relative',
                                width: { xs: 85, sm: 100, md: 115 },
                                height: { xs: 85, sm: 100, md: 115 },
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                background: 'transparent',
                            }}
                        >
                            <Link href="/">
                                <Image
                                    src={val.avatar}
                                    alt={val.createdAt}
                                    fill
                                    sizes="115px"
                                    quality={100}
                                    style={{
                                        objectFit: 'contain',
                                    }}
                                />
                            </Link>
                        </Box>

                        <Typography
                            sx={{
                                mt: 1.5,
                                fontSize: { xs: 12, sm: 14 },
                                fontWeight: 700,
                                textAlign: 'center',
                            }}
                        >
                            {val.createdAt}
                        </Typography>
                    </motion.div>
                ))}
            </Box>
        </Box>
    )
}
