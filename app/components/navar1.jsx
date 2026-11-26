
import { Box } from '@mui/material'
import React from 'react'

export default function Navar1() {
    return (
        <Box
        
            sx={{
                width: "100%",
                minHeight: "40px",
                background: "#292524",
                color: "#FAFAF9",
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 0.7,
                px: 2,
                py: 1,
                mt: { xs: "145px", md: "100px" },
                position: "relative",
                zIndex: 100,
                fontSize: { xs: "10px", sm: "12px" },
                fontWeight: 500,
                textAlign: "center",
                letterSpacing: "0.2px",
            }}
        >
            Up to 30% off selected styles for Nike Black Friday Days.
            Offer valid until 1st December 09:00 (CET).

            <Box
                component="span"
                sx={{
                    fontWeight: 800,
                    cursor: "pointer",
                    textDecoration: "underline",
                    ml: 0.5,
                    '&:hover': {
                        opacity: 0.65
                    }
                }}
            >
                Shop Now
            </Box>
        </Box>
    )
}
