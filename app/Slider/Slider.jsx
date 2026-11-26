
"use client"
import { Box, Typography, IconButton } from '@mui/material'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Autoplay } from 'swiper/modules'
export default function Slider() {
    const [slides, setSlides] = useState([])

    useEffect(() => {
        fetch('https://6b07f6b058419b87a438eefe.mockapi.io/Card')
            .then(res => res.json())
            .then(data => setSlides(data.filter(item => Number(item.id) >= 26 && Number(item.id) <= 35)))
            .catch(error => console.log(error))
    }, [])

    return (
        <Box
            sx={{
                width: '100%',
                px: { xs: 2, md: 5 },
                mt: '84px',
                mb: 10,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 4,
                }}
            >
                <Typography
                    sx={{
                        fontSize: { xs: 22, md: 28 },
                        fontWeight: 700,
                    }}
                >
                    STORIES THAT MOVE US
                </Typography>

                <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton
                        className="nike-prev"
                        sx={{ bgcolor: '#f1f1f1', color: '#111' }}
                    >
                        <ChevronLeft />
                    </IconButton>

                    <IconButton
                        className="nike-next"
                        sx={{ bgcolor: '#f1f1f1', color: '#111' }}
                    >
                        <ChevronRight />
                    </IconButton>
                </Box>
            </Box>

            {slides.length > 0 && (
                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation={{
                        prevEl: '.nike-prev',
                        nextEl: '.nike-next',
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    spaceBetween={16}
                    slidesPerView={1.15}
                    breakpoints={{
                        600: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        900: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                    }}



                    style={{ width: '100%' }}
                >
                    {slides.map((item) => (
                        <SwiperSlide key={item.id}>
                            <Box
                                component="a"
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    display: 'block',
                                    color: 'inherit',
                                    textDecoration: 'none',
                                }}
                            >
                                <Box
                                    sx={{
                                        position: 'relative',
                                        width: '100%',
                                        aspectRatio: '1.5 / 1',
                                        overflow: 'hidden',
                                        borderRadius: '3px',
                                        bgcolor: '#f5f5f5',
                                    }}
                                >
                                    <Image
                                        src={item.avatar}
                                        alt={item.createdAt}
                                        fill
                                        sizes="(max-width: 600px) 90vw, (max-width: 900px) 50vw, 33vw"
                                        quality={90}
                                        style={{
                                            objectFit: 'cover',
                                            transition: 'transform 0.5s ease',
                                        }}
                                    />
                                </Box>

                                <Typography
                                    sx={{
                                        mt: 2,
                                        fontSize: { xs: 16, md: 18 },
                                        fontWeight: 700,
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {item.createdAt}
                                </Typography>

                                <Typography
                                    sx={{
                                        mt: 0.8,
                                        fontSize: 14,
                                        color: '#666',
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {item.name}
                                </Typography>
                            </Box>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </Box>
    )
}
