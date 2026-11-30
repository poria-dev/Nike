
"use client"

import {
    FavoriteBorder,
    ShoppingBasketOutlined,
    Search,
    Menu,
    Close,
    HomeOutlined,
    ArrowBack
} from '@mui/icons-material'

import {
    Box,
    Input,
    List,
    ListItem,
    Stack,
    IconButton,
    Button
} from '@mui/material'

import React, { useState } from 'react'
import { motion } from "motion/react"
import Link from 'next/link'
import { useRouter } from 'next/navigation'


export default function Header() {

    const [activeMenu, setActiveMenu] = useState(null)
    const [mobileMenu, setMobileMenu] = useState(false)
    const route = useRouter()

    const menuData = {
        men: {
            title: 'Men Collection',
            columns: [
                { title: 'All', items: ['View All Men'] },
                { title: 'Featured', items: ['New Arrivals', 'Best Sellers', 'Trending Now', 'Sale'] },
                { title: 'Shoes', items: ['Lifestyle', 'Running', 'Basketball', 'Football', 'Training'] },
                { title: 'Clothing', items: ['Tops', 'Leggings', 'Jackets'] },
                { title: 'Accessories', items: ['Bags', 'Caps', 'Socks', 'Equipment'] }
            ]
        },

        women: {
            title: 'Women Collection',
            columns: [
                { title: 'All', items: ['View All Women'] },
                { title: 'Featured', items: ['New Arrivals', 'Best Sellers', 'Trending Now', 'Sale'] },
                { title: 'Shoes', items: ['Lifestyle', 'Running', 'Training'] },
                { title: 'Clothing', items: ['Tops', 'Leggings', 'Sports Bras', 'Jackets'] },
                { title: 'Accessories', items: ['Bags', 'Caps', 'Socks', 'Equipment'] }
            ]
        },

        sport: {
            title: 'Sport Collection',
            columns: [
                { title: 'All', items: ['View All Sports'] },
                { title: 'Popular Sports', items: ['Running', 'Football', 'Basketball'] },
                { title: 'Training', items: ['Training'] },
                { title: 'Shoes', items: ['Running', 'Training', 'Football'] },
                { title: 'Collections', items: ['Lifestyle'] }
            ]
        },

        new: {
            title: 'Discover What’s New',
            columns: [
                { title: 'All', items: ['View All Products'] },
                { title: 'New Releases', items: ['New Arrivals'] },
                { title: 'Trending', items: ['Best Sellers'] },
                { title: 'Collections', items: ['Lifestyle'] },
                { title: 'Discover', items: ['All Products'] }
            ]
        }
    }

    const getCategoryLink = (item) => {

        if (item.startsWith('View All')) {
            return '/category/all'
        }

        if (item === 'All Products') {
            return '/category/all'
        }

        return `/category/${encodeURIComponent(item)}`
    }

    return (
        <Box
            onMouseLeave={() => setActiveMenu(null)}
            sx={{
                width: "100%",
                background: "#FAFAF9",
                display: "flex",
                alignItems: "center",
                flexWrap: { xs: "wrap", md: "nowrap" },
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 100000,
                px: { xs: 2, sm: 3, md: 3, lg: 4 },
                py: { xs: 1, md: 0 },
                minHeight: { xs: 68, md: 76 },
                boxSizing: 'border-box',
                borderBottom: "1px solid #E7E5E4",
            }}
        >

            <Stack
                sx={{
                    width: { xs: 'auto', md: '12%' },
                    flexShrink: 0,
                    pl: { xs: 0, md: 1 },
                }}
            >
                <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
                    <svg viewBox="0 0 24 24" width="55px" height="55px" fill="none">
                        <path
                            fill="black"
                            fillRule="evenodd"
                            d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z"
                            clipRule="evenodd"
                        />
                    </svg>
                </Link>
            </Stack>

            <List
                className='*:text-base *:font-bold *:cursor-pointer *:capitalize'
                sx={{
                    flex: 1,
                    minWidth: 0,
                    display: { xs: "none", md: "flex" },
                    justifyContent: "center",
                    gap: { md: 0, lg: 1 },
                    px: 1,
                    '& .MuiListItem-root': {
                        width: 'auto',
                        px: { md: 1.2, lg: 1.8 },
                        py: 3,
                        position: 'relative',
                        whiteSpace: 'nowrap',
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
                        sx={{
                            color: activeMenu === item ? '#292524' : '#44403C'
                        }}
                    >
                        {item}
                    </ListItem>
                ))}
            </List>

            <Stack
                direction="row"
                alignItems="center"
                gap={0.8}
                sx={{
                    display: { xs: 'none', md: 'flex' },
                    flexShrink: 0,
                    mr: 2
                }}
            >

                <Button
                    component={Link}
                    href="/"
                    startIcon={<HomeOutlined />}
                    sx={{
                        color: '#292524',
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: 0.5,
                        px: 1.5,
                        py: 0.8,
                        minWidth: 'auto',
                        borderRadius: '50px',
                        background: '#F0EFEC',
                        whiteSpace: 'nowrap',
                        transition: '.3s',
                        '&:hover': {
                            background: '#292524',
                            color: '#fff'
                        }
                    }}
                >
                    HOME
                </Button>
            </Stack>

            <Stack
                sx={{
                    width: { xs: 'auto', md: 'auto' },
                    ml: { xs: 'auto', md: 0 },
                    flexShrink: 0,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 0.5,
                    order: 2
                }}
            >

                <Box sx={{
                    display: { xs: "none", md: "flex" },
                    alignItems: "center",
                    background: "#F5F5F4",
                    borderRadius: "50px",
                    px: 1.8,
                    width: { md: '145px', lg: "185px" },
                    height: "40px",
                    border: "1px solid transparent",
                    '&:focus-within': {
                        borderColor: '#A8A29E',
                        background: '#fff',
                    }
                }}>
                    <Search sx={{ color: "#78716C", fontSize: 20 }} />

                    <Input
                        disableUnderline
                        placeholder="Search..."
                        sx={{ ml: 1, width: "100%", fontSize: "13px" }}
                    />
                </Box>

                <IconButton
                    sx={{
                        color: "#292524",
                        '&:hover': { background: '#F0EFEC' }
                    }}
                >
                    <FavoriteBorder />
                </IconButton>

                <IconButton
                    sx={{
                        color: "#292524",
                        '&:hover': { background: '#F0EFEC' }
                    }}
                >
                    <ShoppingBasketOutlined />
                </IconButton>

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

            <Box sx={{
                display: { xs: "flex", md: "none" },
                width: "100%",
                order: 3,
                mt: 1,
                mb: 0.5,
                alignItems: "center",
                background: "#F0EFEC",
                borderRadius: "12px",
                px: 2,
                height: "44px",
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
                maxHeight: activeMenu ? '450px' : '0px',
                opacity: activeMenu ? 1 : 0,
                visibility: activeMenu ? 'visible' : 'hidden',
                transition: 'all .35s ease',
                pointerEvents: activeMenu ? 'auto' : 'none',
                display: { xs: 'none', md: 'block' }
            }}>

                {activeMenu && (
                    <Box sx={{ px: { md: 4, lg: 8 }, py: 5 }}>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            sx={{ mb: 5 }}
                        >
                            <Box sx={{
                                fontSize: 25,
                                fontWeight: 800,
                                color: '#292524'
                            }}>
                                {menuData[activeMenu].title}
                            </Box>
                        </Stack>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="flex-start"
                            gap={3}
                            sx={{
                                width: '100%',
                                flexWrap: 'nowrap',
                            }}
                        >

                            {menuData[activeMenu].columns.map((column, index) => (

                                <motion.div
                                    key={`${activeMenu}${index}`}
                                    initial={{ y: 35, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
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

                                    <Box sx={{
                                        width: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'flex-start'
                                    }}>

                                        <Box sx={{
                                            fontSize: 13,
                                            fontWeight: 800,
                                            color: '#292524',
                                            mb: 2.5,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                        }}>
                                            {column.title}
                                        </Box>

                                        <Stack gap={1.5} sx={{ width: '100%' }}>

                                            {column.items.map((item) => (

                                                <Link
                                                    key={item}
                                                    href={getCategoryLink(item)}
                                                    onClick={() => setActiveMenu(null)}
                                                    style={{ textDecoration: 'none' }}
                                                >
                                                    <Box sx={{
                                                        fontSize: 14,
                                                        color: '#78716C',
                                                        cursor: 'pointer',
                                                        width: 'fit-content',
                                                        transition: 'all .2s ease',
                                                        '&:hover': {
                                                            color: '#292524',
                                                            transform: 'translateX(5px)'
                                                        }
                                                    }}>
                                                        {item}
                                                    </Box>
                                                </Link>

                                            ))}

                                        </Stack>

                                    </Box>

                                </motion.div>

                            ))}

                        </Stack>

                    </Box>
                )}
            </Box>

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
                                maxHeight: activeMenu === item ? '600px' : '0px',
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

                                                    <Link
                                                        key={value}
                                                        href={getCategoryLink(value)}
                                                        onClick={() => {
                                                            setMobileMenu(false)
                                                            setActiveMenu(null)
                                                        }}
                                                        style={{ textDecoration: 'none' }}
                                                    >
                                                        <Box sx={{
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
                                                    </Link>

                                                ))}

                                            </Stack>

                                        </Box>
                                    ))}

                                </Box>
                            </Box>

                        </Box>
                    ))}

                </Stack>
            </Box>

        </Box>
    )
}
