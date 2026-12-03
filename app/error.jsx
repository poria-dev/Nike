"use client"
import React from 'react'
import Link from 'next/link'
import { Box, Button, Container, Typography } from '@mui/material'

export default function NotFound() {
    return (
        <Container maxWidth="md">
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 2,
                }}
            >
                <Typography
                    sx={{
                        fontSize: { xs: 100, md: 160 },
                        fontWeight: 900,
                        lineHeight: 1,
                        color: '#171717',
                    }}
                >
                    404
                </Typography>

                <Typography variant="h4" fontWeight={800}>
                    Page Not Found
                </Typography>

                <Typography color="text.secondary">
                    The page you are looking for doesn't exist or has been moved.
                </Typography>

                <Button
                    component={Link}
                    href="/"
                    variant="contained"
                    sx={{
                        mt: 2,
                        px: 5,
                        py: 1.5,
                        borderRadius: 50,
                        bgcolor: '#171717',
                        '&:hover': { bgcolor: '#404040' },
                    }}
                >
                    Back to Home
                </Button>
            </Box>
        </Container>
    )
}
