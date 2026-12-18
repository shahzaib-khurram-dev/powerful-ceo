import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import symbol from '../assets/Symbol.svg'
import user from '../assets/Elena Jackson.png'
import background from '../assets/background.jpg'
import LeadershipProblems from "../components/home/LeadershipProblems";
import Pathway from "../components/home/Pathway";
import HomeHero from "../components/home/HomeHero";

export default function Home() {
    return <>
        <HomeHero />
        <LeadershipProblems />
        <Pathway />

        <Box sx={{ paddingInline: { xs: "16px", lg: "80px" }, paddingBlock: { xs: "40px", sm: "60px", lg: "60px" }, bgcolor: 'background.paper' }}>
            <Box sx={{
                borderRadius: 2,
                padding: { lg: "32px", xs: "20px" },
                backgroundImage: `url(${background})`,
                backgroundSize: 'cover',
                overflow: 'hidden',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                marginInline: 'auto'
            }}>
                <Typography sx={{ fontFamily: 'lora', fontSize: { xs: "30px", lg: "40px" }, lineHeight: { xs: "39px", lg: "50px" }, fontWeight: 600, color: "white", width: "70%" }}>
                    Grounded in method. Governed by evidence.
                    Led by human judgement.
                </Typography>
                <Typography variant="body2" sx={{ my: 3, color: 'white', fontSize: { xs: '14px', lg: "16px" } }}>
                    AI supports analysis and synthesis. PEACEful CEO makes assumptions visible and distinguishes evidence from inference. Judgement, accountability and consequential decisions remain with human leaders.
                </Typography>
                <Button sx={{ bgcolor: "white", p: "12px 16px", fontSize: "16px", fontWeight: 600, lineHeight: "24px" }}>
                    Read about responsible AI and security.
                </Button>
            </Box>
        </Box>

        <Box sx={{ paddingInline: { lg: "80px", xs: "16px" }, paddingBlock: { xs: "40px", md: "60px" } }}>
            <Box sx={{ width: { lg: "50%", sm: "70%", xs: "100%" }, textAlign: 'center', marginInline: 'auto' }}>
                <Chip
                    label="EXPERIENCE BEHIND THE METHOD"
                    sx={{
                        bgcolor: 'secondary.main', color: "#049E95", fontSize: "13px", lineHeight: "20px", letterSpacing: '1px', fontWeight: 600,
                        px: "6px", py: "12px"
                    }} />
                <Typography
                    sx={{ color: "text.primary", fontSize: { lg: "40px", xs: "24px" }, lineHeight: { lg: "50px", xs: "32px" }, fontFamily: 'lora', fontWeight: 600, mt: "20px" }}>
                    Developed in real leadership and transformation environments.
                </Typography>
                <Typography variant="subtitle1" sx={{ fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary', mx: 'auto', marginBlock: "24px" }}>
                    AI supports analysis and synthesis. PEACEful CEO makes assumptions visible and distinguishes evidence from inference. Judgement, accountability and consequential decisions remain with human leaders.
                </Typography>
            </Box>
            <Box sx={{ position: "relative", bgcolor: 'background.paper', borderRadius: 2, padding: { lg: "32px", xs: "20px" }, border: "1px solid #DDDEE8" }}>
                <Box component="img" src={symbol} sx={{ position: "absolute", top: "12px", left: "12px", height: { lg: '61px', xs: "52" } }} />
                <Typography variant="h4" sx={{ lineHeight: { lg: "40px", xs: "34px" }, fontSize: { xs: '24px', lg: "28px" } }}>
                    AI supports analysis and synthesis. PEACEful CEO makes assumptions visible and distinguishes evidence from inference. Judgement, accountability and consequential decisions remain with human leaders.
                </Typography>
                <Box sx={{ padding: "5px 6px", mt: 2, width: "90%", display: "flex", alignItems: 'center', gap: 1.5 }}>
                    <Box component="img" src={user} />
                    <Box>
                        <Typography variant="h6">Elena Jackson</Typography>
                        <Typography variant="body2" sx={{ fontFamily: "Inter" }}>Web Developer</Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    </>
}