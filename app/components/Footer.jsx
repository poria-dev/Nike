
'use client'

import React, { useState } from 'react'
import Image from 'next/image'

import {
    Box,
    Container,
    Typography,
    Stack,
    Divider,
    Collapse
} from '@mui/material'

import {
    KeyboardArrowDown,
    ArrowOutward,
    GitHub,
    Instagram,
    Telegram,
    LinkedIn,
    SportsBasketball
} from '@mui/icons-material'

import { motion } from 'motion/react'

const footerGroups = [
    {
        title: 'Resources',
        links: [
            'Find A Store',
            'Nike Journal',
            'Become A Member',
            'Student Discounts',
            'Send Us Feedback'
        ]
    },
    {
        title: 'Help',
        links: [
            'Get Help',
            'Order Status',
            'Shipping And Delivery',
            'Returns',
            'Payment Options',
            'Contact Us'
        ]
    },
    {
        title: 'Company',
        links: [
            'About Nike',
            'News',
            'Careers',
            'Investors',
            'Sustainability'
        ]
    },
    {
        title: 'Community',
        links: [
            'Nike Membership',
            'Nike Run Club',
            'Nike Training Club',
            'Nike By You'
        ]
    }
]

const guideLinks = [
    'Nike Air',
    'Air Max',
    'Air Force 1',
    'Dunk',
    'Jordan',
    'Pegasus',
    'React',
    'Vomero'
]

const legalLinks = [
    'Terms Of Use',
    'Terms Of Sale',
    'Privacy Policy',
    'Cookie Policy'
]

const socialLinks = [
    {
        name: 'GitHub',
        url: 'https://github.com/poria-dev',
        icon: GitHub
    },
    {
        name: 'Instagram',
        url: 'https://instagram.com/poria.frontend',
        icon: Instagram
    },
    {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/pooria-rezaee',
        icon: LinkedIn
    },
    {
        name: 'Telegram',
        url: 'https://t.me/pori_07',
        icon: Telegram
    }
]

const reveal = {
    hidden: {
        opacity: 0,
        y: 22
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1]
        }
    }
}

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.09
        }
    }
}

export default function Footer() {
    const [activeAccordion, setActiveAccordion] = useState(null)

    const toggleAccordion = (index) => {
        setActiveAccordion(activeAccordion === index ? null : index)
    }

    const textLinkStyle = {
        color: '#707070',
        fontSize: 12,
        fontWeight: 400,
        lineHeight: 2.2,
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'color .2s ease',
        width: 'fit-content',
        '&:hover': {
            color: '#111'
        }
    }

    return (
        <Box
            component="footer"
            sx={{
                width: '100%',
                bgcolor: '#FAFAF9',
                borderTop: '1px solid #E7E5E4',
                color: '#111',
                mt: 8,
                overflow: 'hidden',
                mx: "auto"
            }}
        >
            <Container
                maxWidth="xl"
                sx={{
                    px: { xs: 2.5, sm: 4, md: 6 },
                    pt: { xs: 4, md: 7 },
                    pb: 3
                }}
            >
                <Box
                    component={motion.div}
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, 1fr)',
                            md: '1.3fr 1fr 1fr 1fr'
                        },
                        gap: { xs: 0, md: 5 }
                    }}
                >
                    {footerGroups.map((group, index) => (
                        <Box
                            key={group.title}
                            component={motion.div}
                            variants={reveal}
                        >
                            <Box
                                onClick={() => toggleAccordion(index)}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    cursor: { xs: 'pointer', md: 'default' },
                                    py: { xs: 2, md: 0 },
                                    mb: { md: 2 }
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        fontWeight: 800,
                                        textTransform: 'uppercase',
                                        letterSpacing: '.7px'
                                    }}
                                >
                                    {group.title}
                                </Typography>

                                <KeyboardArrowDown
                                    sx={{
                                        display: { xs: 'block', md: 'none' },
                                        fontSize: 20,
                                        transform: activeAccordion === index
                                            ? 'rotate(180deg)'
                                            : 'rotate(0deg)',
                                        transition: '.3s'
                                    }}
                                />
                            </Box>

                            <Divider
                                sx={{
                                    display: { xs: 'block', md: 'none' },
                                    borderColor: '#E7E5E4'
                                }}
                            />

                            <Box
                                sx={{
                                    display: { xs: 'none', md: 'flex' },
                                    flexDirection: 'column',
                                    gap: 1
                                }}
                            >
                                {group.links.map((label) => (
                                    <Typography
                                        key={label}
                                        component="span"
                                        sx={textLinkStyle}
                                    >
                                        {label}
                                    </Typography>
                                ))}
                            </Box>

                            <Collapse
                                in={activeAccordion === index}
                                sx={{
                                    display: { xs: 'block', md: 'none' }
                                }}
                            >
                                <Stack spacing={1.5} sx={{ py: 2 }}>
                                    {group.links.map((label) => (
                                        <Typography
                                            key={label}
                                            component="span"
                                            sx={textLinkStyle}
                                        >
                                            {label}
                                        </Typography>
                                    ))}
                                </Stack>
                            </Collapse>
                        </Box>
                    ))}
                </Box>

                <Divider
                    sx={{
                        my: { xs: 3, md: 5 },
                        borderColor: '#E7E5E4'
                    }}
                />

                <Box
                    component={motion.div}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' },
                        justifyContent: 'space-between',
                        gap: 3
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                fontSize: 12,
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                letterSpacing: '.7px',
                                mb: 2
                            }}
                        >
                            Featured
                        </Typography>

                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: { xs: 1.5, md: 2.5 }
                            }}
                        >
                            {guideLinks.map((label, index) => (
                                <Box
                                    key={label}
                                    component={motion.div}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.04
                                    }}
                                >
                                    <Typography
                                        component="span"
                                        sx={textLinkStyle}
                                    >
                                        {label}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            color: '#707070'
                        }}
                    >
                        <SportsBasketball sx={{ fontSize: 17 }} />

                        <Typography sx={{ fontSize: 12 }}>
                            Nike Inspired Store
                        </Typography>
                    </Box>
                </Box>

                <Box
                    sx={{
                        mt: { xs: 5, md: 7 },
                        pt: { xs: 4, md: 6 },
                        borderTop: '1px solid #E7E5E4'
                    }}
                >
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                md: '420px minmax(0, 1fr)'
                            },
                            gap: { xs: 4, md: 10, lg: 14 },
                            alignItems: 'center'
                        }}
                    >
                        <Box
                            component={motion.div}
                            initial={{
                                opacity: 0,
                                x: -35
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            whileHover={{
                                y: -5,
                                transition: { duration: 0.3 }
                            }}
                            sx={{
                                width: '100%',
                                aspectRatio: { xs: '4 / 5', md: '3 / 4' },
                                maxHeight: { md: 620 },
                                position: 'relative',
                                overflow: 'hidden',
                                bgcolor: '#E7E5E4',
                                borderRadius: 1
                            }}
                        >
                            <Image
                                src="/me.png"
                                alt="Pooria Rezaee"
                                fill
                                sizes="(max-width: 900px) 100vw, 420px"
                                style={{
                                    objectFit: 'cover',
                                    objectPosition: 'center 35%'
                                }}
                            />
                        </Box>

                        <Box
                            component={motion.div}
                            initial={{
                                opacity: 0,
                                x: 35
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.12,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            sx={{ pl: { md: 1 } }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    letterSpacing: 2,
                                    color: '#777',
                                    mb: 2.5,
                                    textTransform: 'uppercase'
                                }}
                            >
                                About The Developer
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: { xs: 38, sm: 48, md: 62 },
                                    fontWeight: 900,
                                    letterSpacing: -2,
                                    lineHeight: 1,
                                    color: '#111',
                                    textTransform: 'uppercase'
                                }}
                            >
                                PORIA

                                <Box
                                    component="span"
                                    sx={{
                                        display: 'block',
                                        color: '#999'
                                    }}
                                >
                                    REZAEE.
                                </Box>
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 2.5,
                                    fontSize: 13,
                                    fontWeight: 700,
                                    letterSpacing: 1,
                                    color: '#555',
                                    textTransform: 'uppercase'
                                }}
                            >
                                Front-End Developer
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 3.5,
                                    maxWidth: 520,
                                    fontSize: 14,
                                    lineHeight: 2.2,
                                    color: '#666'
                                }}
                            >
                                I'm a Front-End Developer passionate about creating
                                modern websites, clean interfaces and smooth user
                                experiences. I enjoy turning ideas into functional
                                and responsive digital products.
                            </Typography>

                            <Divider
                                sx={{
                                    my: 4,
                                    borderColor: '#E7E5E4'
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 11,
                                    fontWeight: 800,
                                    letterSpacing: 1.5,
                                    mb: 2.5,
                                    textTransform: 'uppercase'
                                }}
                            >
                                FIND ME ON
                            </Typography>

                            <Stack
                                direction="row"
                                flexWrap="wrap"
                                useFlexGap
                                gap={{ xs: 2.5, sm: 3.5 }}
                            >
                                {socialLinks.map((item, index) => {
                                    const SocialIcon = item.icon

                                    return (
                                        <Box
                                            key={item.name}
                                            component={motion.a}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{
                                                opacity: 0,
                                                y: 12
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                y: 0
                                            }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.4,
                                                delay: index * 0.08
                                            }}
                                            whileHover={{
                                                y: -3
                                            }}
                                            sx={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                color: '#555',
                                                textDecoration: 'none',
                                                fontSize: 13,
                                                fontWeight: 600,
                                                transition: '.25s',
                                                '&:hover': {
                                                    color: '#111'
                                                },
                                                '&:hover .social-icon': {
                                                    color: '#111'
                                                }
                                            }}
                                        >
                                            <SocialIcon
                                                className="social-icon"
                                                sx={{
                                                    fontSize: 19,
                                                    color: '#777',
                                                    transition: '.25s'
                                                }}
                                            />

                                            {item.name}

                                            <ArrowOutward
                                                sx={{ fontSize: 13 }}
                                            />
                                        </Box>
                                    )
                                })}
                            </Stack>

                            <Typography
                                sx={{
                                    mt: 5,
                                    fontSize: 11,
                                    color: '#999',
                                    letterSpacing: 1
                                }}
                            >
                                DESIGN. DEVELOP. CREATE.
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Divider
                    sx={{
                        my: 4,
                        borderColor: '#E7E5E4'
                    }}
                />

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', md: 'center' },
                        gap: 2
                    }}
                >
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={{ xs: 1, sm: 2 }}
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                    >
                        <Typography
                            sx={{
                                fontSize: 11,
                                color: '#707070'
                            }}
                        >
                            © Nike. All rights reserved.
                        </Typography>

                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: { xs: 1.5, sm: 2 }
                            }}
                        >
                            {legalLinks.map((label) => (
                                <Typography
                                    key={label}
                                    component="span"
                                    sx={{
                                        ...textLinkStyle,
                                        fontSize: 11
                                    }}
                                >
                                    {label}
                                </Typography>
                            ))}
                        </Box>
                    </Stack>

                    <Typography
                        sx={{
                            fontSize: 11,
                            color: '#707070',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        Nike Inspired Store
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}
