import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Chip from "@mui/material/Chip"
import Typography from "@mui/material/Typography"
import background from '../assets/background.jpg'

export default function Background() {
    return (
        <Box sx={{
            backgroundImage: `url(${background})`,
            backgroundSize: 'cover',
            overflow: 'hidden',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            width: "100%",
            minHeight: "600px",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            py: { md: "75px", xs: "40px" }
        }}>
            <Box sx={{ width: { md: "50%", xs: "90%", sm: "70%" } }}>
                <Chip
                    label="BEGIN WITH CLARITY"
                    sx={{ bgcolor: 'white', px: '6px', py: '12px', mb: "24px", fontSize: '13px' }}
                />

                <Typography sx={{
                    color: 'white',
                    fontFamily: 'Lora',
                    fontSize: { lg: "40px", xs: "30px" },
                    lineHeight: { lg: "50px", xs: "39px" },
                    fontWeight: 600,
                    mb: '14px'
                }}>
                    Start with the challenge you can feel but have not yet fully explained.
                </Typography>

                <Typography variant='subtitle1' sx={{
                    color: 'white',
                    width: { md: "80%", xs: "100%" },
                    mx: 'auto',
                    fontSize: { xs: "16px" },
                    lineHeight: { xs: "26px" }
                }}>
                    The free diagnostic helps identify the pattern behind your challenge and decide whether deeper diagnosis is warranted.
                </Typography>

                <Button sx={{
                    px: 1,
                    py: 1.25,
                    bgcolor: 'white',
                    mt: '50px',
                    color: '#0D4036',
                    '&:hover': { bgcolor: '#E0F2F0' }
                }}>
                    Start the free PEACE Diagnostic
                </Button>
            </Box>
        </Box >
    )
}