import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import logo from '../assets/PEACEful CEO — original logo.svg'
import chatIcon from '../assets/message-circle-more.svg'
import btnDown from '../assets/chevron-down.svg'
import btnRight from '../assets/chevron-right.svg'
import menu from '../assets/menu.svg'
import { useState } from "react";
import { CloseOutlined } from "@mui/icons-material";

export default function Header() {
    const [anchorEl, setAnchorEl] = useState<any>(null)
    const [mobileMenu, setMobileMenu] = useState<any>(false)

    const dropdown = (
        <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={_ => setAnchorEl(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }} >
            <MenuItem sx={{ backgroundColor: 'secondary.main', display: "flex", justifyContent: 'space-between' }}>
                Executives
                <Box component="img" src={btnRight} alt="dropdown" />
            </MenuItem>
            <MenuItem>Leadership</MenuItem>
            <MenuItem>Enterprise</MenuItem>
            <MenuItem>Strategic Challenge Diagnostic</MenuItem>
        </Menu>
    )

    return <>
        <AppBar sx={{ paddingInline: { xs: "24px", md: "54px", lg: "140px" }, paddingBlock: { xs: "14px", sm: "16px", lg: '24px' }, position: "sticky" }}>
            <Toolbar disableGutters sx={{ justifyContent: "space-between", alignItems: 'center' }}>
                <Box component="img" alt="logo" src={logo} sx={{ width: "162px", height: "20px" }} />
                <Box component="nav" sx={{ display: { md: 'flex', xs: 'none' }, gap: { md: "16px", lg: "24px" } }}>
                    <Button>Platform</Button>
                    <Button onClick={e => setAnchorEl(e.currentTarget)} endIcon={<Box component="img" src={btnDown} />}>
                        Solution
                    </Button>
                    <Button>How it works</Button>
                    <Button>Pricing</Button>
                    <Button>Resources</Button>
                    <Button>About</Button>
                </Box>
                <Button startIcon={<Box component="img" src={chatIcon} alt="chat icon" />} variant="contained" sx={{ display: { xs: "none", md: "flex" } }}>
                    Start Free Diagnostic
                </Button>
                <IconButton
                    sx={{ padding: '8px', backgroundColor: '#F8F8FB', borderRadius: '8px', border: '1px solid #1E1E1E33', display: { md: 'none' } }}
                    onClick={_ => setMobileMenu(true)}
                >
                    <Box component="img" src={menu} />
                </IconButton>
            </Toolbar>
            {dropdown}
        </AppBar>

        <Drawer open={mobileMenu} onClose={_ => setMobileMenu(false)} anchor="right" slotProps={{ paper: { sx: { width: { xs: "70%", sm: 360 } } } }}>
            <Box sx={{ display: "flex", alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2 }}>
                <IconButton onClick={_ => setMobileMenu(false)} sx={{}}>
                    <CloseOutlined />
                </IconButton>
                <Box sx={{ display: "flex", flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: { xs: 2 } }}>
                    <Button>Platform</Button>
                    <Button onClick={e => setAnchorEl(e.currentTarget)} endIcon={<Box component="img" src={btnDown} />}>
                        Solution
                    </Button>
                    <Button>How it works</Button>
                    <Button>Pricing</Button>
                    <Button>Resources</Button>
                    <Button>About</Button>
                </Box>
                <Button startIcon={<Box component="img" src={chatIcon} alt="chat icon" />} variant="contained" sx={{ display: 'flex', fontSize: 14 }} >
                    Start Free Diagnostic
                </Button>
            </Box>
        </Drawer >
    </>
}