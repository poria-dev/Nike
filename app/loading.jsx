
import React from 'react'
import { Box, Container, Skeleton } from '@mui/material'

export default function Loading() {
    return (
        <Container maxWidth="xl" sx={{ py: 5 }}>
            <Box sx={{ mb: 4 }}>
                <Skeleton variant="text" width="25%" height={45} />
                <Skeleton variant="text" width="40%" height={25} />
            </Box>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(2, 1fr)',
                        sm: 'repeat(3, 1fr)',
                        md: 'repeat(4, 1fr)',
                    },
                    gap: 3,
                }}
            >
                {Array.from({ length: 8 }).map((val, index) => (
                    <Box key={index}>
                        <Skeleton
                            variant="rounded"
                            width="100%"
                            height={250}
                            animation="wave"
                            sx={{ borderRadius: 2 }}
                        />

                        <Skeleton variant="text" width="75%" height={30} sx={{ mt: 1 }} />
                        <Skeleton variant="text" width="45%" height={24} />
                    </Box>
                ))}
            </Box>
        </Container>
    )
}
