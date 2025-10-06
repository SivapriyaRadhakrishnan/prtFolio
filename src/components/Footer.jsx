import Box from '@mui/material/Box'
import React from 'react'
import Stack from '@mui/material/Stack';
import { IconButton, Typography } from '@mui/material';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';

function Footer() {
    return (
        <div>
            
            {/* Contact Info */}
      <Box sx={{ textAlign: "center", backgroundColor: '#2c2b2bff' ,color: "white" ,pt:2}}>
        <Typography>Email: sivapriyamr4@gmail.com</Typography>
        <Typography>Phone: +91 6282615940 </Typography>

        {/* Social Links */}
        <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
          <IconButton
            component="a"
            href="https://github.com/SivapriyaRadhakrishnan/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: "white" }}
          >
            <FaGithub size={30} />
          </IconButton>
          <IconButton
            component="a"
            href="https://www.linkedin.com/in/sivapriyamr/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: "white" }}
          >
            <FaLinkedin size={30} />
          </IconButton>
        </Stack>
      </Box>
        </div>
    )
}

export default Footer