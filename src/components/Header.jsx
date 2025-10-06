import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

function Header() {
  const navigate = useNavigate();

  // menu settings
  const [anchorEl, setAnchorEl] = useState(null);

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleMenuClose(); // close the menu after navigating
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: '#2c2b2bff' }}>
        <Toolbar>
          {/* Avatar with Menu */}
          <Tooltip title="Open menu">
            <IconButton onClick={handleAvatarClick} sx={{ p: 0, mr: 2 }}>
              <Avatar alt="Sivapriya" src="./public/iconImg.png" />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={() => handleNavigation('/')}>Home</MenuItem>
            <MenuItem onClick={() => handleNavigation('/about')}>About</MenuItem>
            <MenuItem onClick={() => handleNavigation('/projects')}>Projects</MenuItem>
            <MenuItem onClick={() => handleNavigation('/contact')}>Contact</MenuItem>
          </Menu>

          {/* App Title */}
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: 'bold' }}
          >
            SIVAPRIYA M R
          </Typography>

          {/* Navigation Buttons */}
          <Button color="inherit" onClick={() => navigate('/')}>HOME</Button>
          <Button color="inherit" onClick={() => navigate('/about')}>ABOUT</Button>
          <Button color="inherit" onClick={() => navigate('/projects')}>PROJECTS</Button>
          <Button color="inherit" onClick={() => navigate('/contact')}>CONTACT</Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;
