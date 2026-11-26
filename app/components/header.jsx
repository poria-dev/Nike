"use client"
import {
    FavoriteBorder,
    ShoppingBasketOutlined,
    Search,
    Menu,
    Close
} from '@mui/icons-material'

import {
    Box,
    Input,
    List,
    ListItem,
    Stack,
    IconButton
} from '@mui/material'

import React, { useState } from 'react'
import { motion } from "motion/react"
import Link from 'next/link'
export default function Header() {

    const [activeMenu, setActiveMenu] = useState(null)
    const [mobileMenu, setMobileMenu] = useState(false)

    const menuData = {
        men: {
            title: 'Men Collection',
            columns: [
                { title: 'Featured', items: ['New Arrivals', 'Best Sellers', 'Trending Now', 'Sale'] },
                { title: 'Shoes', items: ['Lifestyle', 'Running', 'Basketball', 'Football', 'Training'] },
                { title: 'Clothing', items: ['T-Shirts', 'Hoodies', 'Jackets', 'Pants', 'Shorts'] },
                { title: 'Accessories', items: ['Bags', 'Caps', 'Socks', 'Equipment'] }
            ]
        },
        women: {
            title: 'Women Collection',
            columns: [
                { title: 'Featured', items: ['New Arrivals', 'Best Sellers', 'Trending Now', 'Sale'] },
                { title: 'Shoes', items: ['Lifestyle', 'Running', 'Training', 'Walking'] },
                { title: 'Clothing', items: ['Tops', 'Leggings', 'Sports Bras', 'Jackets'] },
                { title: 'Accessories', items: ['Bags', 'Caps', 'Socks', 'Equipment'] }
            ]
        },
        sport: {
            title: 'Sport Collection',
            columns: [
                { title: 'Popular Sports', items: ['Running', 'Football', 'Basketball', 'Tennis'] },
                { title: 'Training', items: ['Gym', 'Workout', 'Yoga', 'Fitness'] },
                { title: 'Shoes', items: ['Running Shoes', 'Training Shoes', 'Football Boots'] },
                { title: 'Collections', items: ['Performance', 'Outdoor', 'Athletic'] }
            ]
        },
        new: {
            title: 'Discover What’s New',
            columns: [
                { title: 'New Releases', items: ['Latest Shoes', 'Latest Clothing', 'New Accessories'] },
                { title: 'Trending', items: ['Most Popular', 'Trending Shoes', 'Trending Clothing'] },
                { title: 'Collections', items: ['Summer Collection', 'Sport Collection', 'Lifestyle'] },
                { title: 'Discover', items: ['Our Stories', 'Featured Products', 'Coming Soon'] }
            ]
        }
    }

    return (
        <Box
            onMouseLeave={() => setActiveMenu(null)}
            sx={{
                width: "100%",
                background: "#FAFAF9",
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 100000,
                px: { xs: 2, md: 5 },
                py: { xs: 1.5, md: 1 },
                borderBottom: "1px solid #E7E5E4",
            }}
        >



            <Stack sx={{
                width: { xs: "50%", md: "20%" },
                pl: { xs: 0, md: 2 },

            }}>
                <svg viewBox="0 0 24 24" width="65px" height="65px" fill="none">
                    <path fill="black" fillRule="evenodd" d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" clipRule="evenodd" />
                </svg>
            </Stack>




            <List
                className='*:text-base *:font-bold *:cursor-pointer *:capitalize'
                sx={{
                    width: "53%",
                    display: { xs: "none", md: "flex" },
                    justifyContent: "center",
                    gap: 2,
                    '& .MuiListItem-root': {
                        width: 'auto',
                        px: 1.5,
                        py: 3,
                        position: 'relative',
                        transition: '0.2s',
                        '&:hover': { color: '#78716C' },
                        '&:after': {
                            content: '""',
                            position: 'absolute',
                            bottom: 12,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '0%',
                            height: '2px',
                            background: '#292524',
                            transition: '0.3s',
                        },
                        '&:hover:after': { width: '70%' }
                    }
                }}
            >
                {Object.keys(menuData).map((item) => (
                    <ListItem
                        key={item}
                        onMouseEnter={() => setActiveMenu(item)}
                        sx={{ color: activeMenu === item ? '#292524' : '#44403C' }}
                    >
                        {item}
                    </ListItem>
                ))}
            </List>


            {/* DESKTOP SEARCH & ICONS */}

            <Stack sx={{
                width: "20%",
                ml: "auto",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: 1,
                order: 2
            }}>

                <Box sx={{
                    display: { xs: "none", md: "flex" },
                    alignItems: "center",
                    background: "#F5F5F4",
                    borderRadius: "50px",
                    px: 2,
                    width: "230px",
                    height: "42px",
                    border: "1px solid transparent",
                    '&:focus-within': {
                        borderColor: '#A8A29E',
                        background: '#fff',
                    }
                }}>
                    <Search sx={{ color: "#78716C", fontSize: 21 }} />
                    <Input
                        disableUnderline
                        placeholder="Search..."
                        sx={{ ml: 1, width: "100%", fontSize: "14px" }}
                    />
                </Box>

                <IconButton sx={{ color: "#292524" }}>
                    <FavoriteBorder />
                </IconButton>

                <IconButton sx={{ color: "#292524" }}>
                    <ShoppingBasketOutlined />
                </IconButton>

                {/* MOBILE MENU BUTTON */}

                <IconButton
                    onClick={() => setMobileMenu(!mobileMenu)}
                    sx={{
                        display: { xs: "flex", md: "none" },
                        color: "#292524",
                    }}
                >
                    {mobileMenu ? <Close /> : <Menu />}
                </IconButton>

            </Stack>


            {/* MOBILE SEARCH */}

            <Box sx={{
                display: { xs: "flex", md: "none" },
                width: "100%",
                order: 3,
                mt: 1.5,
                mb: 0.5,
                alignItems: "center",
                background: "#F0EFEC",
                borderRadius: "12px",
                px: 2,
                height: "48px",
                border: "1px solid transparent",
                transition: ".2s",
                '&:focus-within': {
                    borderColor: '#A8A29E',
                    background: '#fff',
                }
            }}>
                <Search sx={{ color: "#78716C", fontSize: 23 }} />

                <Input
                    disableUnderline
                    placeholder="Search products, shoes, clothing..."
                    sx={{
                        ml: 1.5,
                        width: "100%",
                        fontSize: "14px",
                        '& input::placeholder': {
                            color: '#A8A29E',
                            opacity: 1
                        }
                    }}
                />
            </Box>



            <Box sx={{
                position: 'absolute',
                top: '100%',
                left: 0,
                width: '100%',
                background: '#FAFAF9',
                borderTop: '1px solid #E7E5E4',
                boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                overflow: 'hidden',
                zIndex: 1000,
                maxHeight: activeMenu ? '450px' : '0px',
                opacity: activeMenu ? 1 : 0,
                visibility: activeMenu ? 'visible' : 'hidden',
                transition: 'all .35s ease',
                pointerEvents: activeMenu ? 'auto' : 'none',
                display: { xs: 'none', md: 'block' }
            }}>

                {activeMenu && (
                    <Box sx={{ px: 12, py: 5 }}>

                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 5 }}>
                            <Box sx={{ fontSize: 25, fontWeight: 800, color: '#292524' }}>
                                {menuData[activeMenu].title}
                            </Box>
                        </Stack>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="flex-start"
                            gap={4}
                            sx={{
                                width: '100%',
                                flexWrap: 'nowrap',
                            }}
                        >
                            {menuData[activeMenu].columns.map((column, index) => (
                                <motion.div
                                    key={`${activeMenu}${index}`}
                                    initial={{
                                        y: 35,
                                        opacity: 0
                                    }}
                                    animate={{
                                        y: 0,
                                        opacity: 1
                                    }}
                                    transition={{
                                        duration: 0.35,
                                        delay: index * 0.08,
                                        ease: 'easeOut'
                                    }}
                                    style={{
                                        flex: '1 1 0',
                                        minWidth: 0
                                    }}
                                >
                                    <Link href="/">
                                        <Box
                                            sx={{
                                                width: '100%',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'flex-start'
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    fontSize: 13,
                                                    fontWeight: 800,
                                                    color: '#292524',
                                                    mb: 2.5,
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px'
                                                }}
                                            >
                                                {column.title}
                                            </Box>

                                            <Stack
                                                gap={1.5}
                                                sx={{
                                                    width: '100%'
                                                }}
                                            >
                                                {column.items.map((item) => (
                                                    <Box
                                                        key={item}
                                                        sx={{
                                                            fontSize: 14,
                                                            color: '#78716C',
                                                            cursor: 'pointer',
                                                            width: 'fit-content',
                                                            transition: 'all .2s ease',
                                                            '&:hover': {
                                                                color: '#292524',
                                                                transform: 'translateX(5px)'
                                                            }
                                                        }}
                                                    >
                                                        {item}
                                                    </Box>
                                                ))}
                                            </Stack>
                                        </Box>
                                    </Link>
                                </motion.div>
                            ))}
                        </Stack>

                    </Box>
                )}
            </Box>


            {/* MOBILE MENU */}

            <Box sx={{
                display: { xs: 'block', md: 'none' },
                position: 'absolute',
                top: '100%',
                left: 0,
                width: '100%',
                background: '#FAFAF9',
                overflow: 'hidden',
                maxHeight: mobileMenu ? '75vh' : '0px',
                opacity: mobileMenu ? 1 : 0,
                visibility: mobileMenu ? 'visible' : 'hidden',
                transition: 'all .35s ease',
                overflowY: mobileMenu ? 'auto' : 'hidden',
                boxShadow: '0 20px 30px rgba(0,0,0,0.06)',
                borderTop: mobileMenu ? '1px solid #E7E5E4' : 'none'
            }}>

                <Stack sx={{ p: 3 }} gap={1}>

                    {Object.keys(menuData).map(item => (
                        <Box key={item}>

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                onClick={() => setActiveMenu(activeMenu === item ? null : item)}
                                sx={{
                                    py: 2,
                                    cursor: 'pointer',
                                    borderBottom: '1px solid #E7E5E4',
                                    fontSize: 17,
                                    fontWeight: 800,
                                    color: '#292524'
                                }}
                            >
                                {item.toUpperCase()}

                                <Box sx={{
                                    fontSize: 20,
                                    transform: activeMenu === item ? 'rotate(45deg)' : 'rotate(0)',
                                    transition: '.3s'
                                }}>
                                    +
                                </Box>
                            </Stack>

                            <Box sx={{
                                maxHeight: activeMenu === item ? '500px' : '0px',
                                overflow: 'hidden',
                                transition: '.3s ease'
                            }}>
                                <Box sx={{ py: 2 }}>
                                    {menuData[item].columns.map((column, index) => (
                                        <Box key={index} sx={{ mb: 2 }}>
                                            <Box sx={{
                                                fontSize: 12,
                                                fontWeight: 800,
                                                color: '#292524',
                                                mb: 1,

                                                letterSpacing: 1
                                            }}>
                                                {column.title.toUpperCase()}
                                            </Box>

                                            <Stack direction="row" flexWrap="wrap" gap={1}>
                                                {column.items.map(value => (
                                                    <Box key={value} sx={{
                                                        background: '#F0EFEC',
                                                        color: '#57534E',
                                                        px: 1.5,
                                                        py: 1,
                                                        mx: 0.5,
                                                        borderRadius: '7px',
                                                        fontSize: 13,
                                                        cursor: 'pointer'
                                                    }}>
                                                        {value}
                                                    </Box>
                                                ))}
                                            </Stack>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>

                        </Box>
                    ))
                    }

                </Stack>
            </Box>

        </Box>
    )
}
