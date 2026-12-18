import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"
import Container from "@mui/material/Container"
import logo from '../assets/PEACEful CEO — original logo.svg'

export default function Footer() {
    return <Box sx={{ width: "100%" }}>
        <Box component="footer" sx={{ width: "100%", paddingBlock: { lg: "80px 40px", xs: "40px" }, paddingInline: { xs: "16px", lg: "80px", sm: "60px" } }}>
            <Container disableGutters maxWidth={false} sx={{ m: 0, p: 0 }}>
                <Grid container spacing={{ lg: 4, md: 2, xs: 2 }}>
                    <Grid size={{ lg: 4, xs: 12 }} >
                        <Box component="img" src={logo} sx={{ width: "162px", height: "20px" }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 400 }} >
                            PEACEful CEO — From complex challenge to measurable change.
                        </Typography>
                    </Grid>
                    <Grid size={{ lg: 2, xs: 6, md: 3 }} >
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '20px', lineHeight: "28px", fontFamily: "lora" }}>
                                Platform
                            </Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>How it Works</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Methodology</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Evidence</Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ lg: 2, xs: 6, md: 3 }} >
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '20px', lineHeight: "28px", fontFamily: "lora" }}>
                                Solutions
                            </Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Executive</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Leadership</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Enterprise</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Strategic Challenge Diagnostic</Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ lg: 2, xs: 6, md: 3 }} >
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '20px', lineHeight: "28px", fontFamily: "lora" }}>
                                Company
                            </Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>About</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Resources</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Contact</Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ lg: 2, xs: 6, md: 3 }} >
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '20px', lineHeight: "28px", fontFamily: "lora" }}>
                                Trust
                            </Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Security</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Privacy</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Terms</Typography>
                            <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: "14px" } }}>Responsible AI notice</Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
        <Box sx={{ width: "100%", paddingBlock: { lg: "24px", xs: "20px" }, paddingInline: { xs: "16px", lg: "80px" }, bgcolor: '#F8F8FB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
            <Typography sx={{ lineHeight: "22px", fontSize: "14px", fontWeight: 400, color: '#515770', flexShrink: 0 }}>
                © PEACEful CEO 2026
            </Typography>
            <Typography sx={{ width: "640px", lineHeight: "22px", fontSize: "14px", fontWeight: 400, color: '#515770' }}>
                PEACEful CEO supports structured reflection, diagnosis and execution. It does not replace legal, medical, psychological, financial, employment or other regulated professional advice.
            </Typography>
        </Box>
    </Box>
}