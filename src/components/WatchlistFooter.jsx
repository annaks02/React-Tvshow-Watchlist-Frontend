import { Box, Button, Stack, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function WatchlistFooter() {
  return (
    <div>
     <Box
      component="footer"
      sx={{
        backgroundColor: '#F8F0E3',
        paddingY: 6,
        paddingX: 4,
        textAlign: 'center',
        boxShadow: '0px -2px 6px rgba(133, 14, 53, 0.3)',
        borderTop: '2px solid #850E35',
        marginTop: 'auto'
      }}
    >
      {/* 🔗 Quick Links */}
      <Stack direction="row" spacing={4} justifyContent="center" sx={{ mb: 3 }}>
        <Button  underline="none" color="#850E35" fontWeight="bold">
          About
        </Button>
        <Button underline="none" color="#850E35" fontWeight="bold">
          Features
        </Button>
        <Button  underline="none" color="#850E35" fontWeight="bold">
          Contact
        </Button>
        <Button  underline="none" color="#850E35" fontWeight="bold" >
          Privacy
        </Button>
      </Stack>
      {/* 📬 Contact Info */}
      <Typography variant="body2" sx={{ color: '#850E35', mb: 1 }}>
        Contact us at <Link href="mailto:hello@showavault.com" color="#850E35">hello@showavault.com</Link>
      </Typography>
      <Typography variant="body2" sx={{ color: '#850E35', mb: 3 }}>
        © {new Date().getFullYear()} ShowaVault. All rights reserved.
      </Typography>

      {/* 🎬 Closing Line */}
      <Typography
        variant="body2"
        sx={{
          color: '#850E35',
          fontStyle: 'italic',
          textShadow: '1px 1px 3px rgba(133, 14, 53, 0.3)',
          letterSpacing: '0.5px'
        }}
      >
        Every title here is a promise — of stories yet to be lived.
      </Typography>
    </Box>


    </div>
  )
}

export default WatchlistFooter