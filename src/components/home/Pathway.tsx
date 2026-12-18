import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Typography from "@mui/material/Typography"
import image1 from '../../assets/image 1.png'
import image2 from '../../assets/image 2.png'
import image3 from '../../assets/image 3.png'
import image4 from '../../assets/image 4.png'

export default function Pathway() {
    return <Box sx={{ paddingInline: { xs: "16px", lg: "80px" }, paddingBlock: { xs: "40px", sm: "60px", lg: "60px" } }}>
        <Box sx={{ width: { xs: "98%", md: "70%", lg: "40%" }, marginInline: 'auto', display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
            <Chip
                label="THE PEACE PATHWAY"
                sx={{
                    bgcolor: 'secondary.main', color: "#049E95", fontSize: "13px", lineHeight: "20px", letterSpacing: '1px', fontWeight: 600,
                    px: "6px", py: "12px", mb: "20px"
                }} />
            <Typography sx={{ textAlign: "center", fontFamily: "lora", fontSize: { xs: "30px", lg: "40px" }, lineHeight: { xs: "39px", lg: "50px" }, pb: "48px", fontWeight: 600 }}>
                A complete path from uncertainty to evidence.
            </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: "column", gap: "32px" }} >
            <Box sx={{ display: 'flex', flexDirection: { xs: "column", sm: "row" }, alignItems: 'center', justifyContent: 'center', gap: { sm: "64px", xs: "24px" }, bgcolor: 'background.paper', borderRadius: 2, padding: { lg: "32px", xs: "20px" }, border: "1px solid #DDDEE8", marginInline: 'auto' }}>
                <Box component="img" src={image1} sx={{ width: { xs: "100%", sm: "50%" } }} />
                <Box>
                    <Typography sx={{ fontFamily: 'lora', fontSize: { xs: "24px", lg: "26px" }, lineHeight: { xs: "32px", lg: "35px" }, fontWeight: 600 }}>
                        Diagnose
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary', my: 1 }}>
                        Establish a baseline, examine the evidence, and identify the gap between current conditions and the desired state.
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: { xs: "column", sm: "row" }, alignItems: 'center', justifyContent: 'center', gap: { sm: "64px", xs: "24px" }, bgcolor: 'background.paper', borderRadius: 2, padding: { lg: "32px", xs: "20px" }, border: "1px solid #DDDEE8", marginInline: 'auto' }}>
                <Box component="img" src={image2} sx={{ width: { xs: "100%", sm: "50%" } }} />
                <Box>
                    <Typography sx={{ fontFamily: 'lora', fontSize: { xs: "24px", lg: "26px" }, lineHeight: { xs: "32px", lg: "35px" }, fontWeight: 600 }}>
                        Decide
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary', my: 1 }}>
                        Test assumptions, weigh competing explanations, and choose what needs to change.
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: { xs: "column", sm: "row" }, alignItems: 'center', justifyContent: 'center', gap: { sm: "64px", xs: "24px" }, bgcolor: 'background.paper', borderRadius: 2, padding: { lg: "32px", xs: "20px" }, border: "1px solid #DDDEE8", marginInline: 'auto' }}>
                <Box component="img" src={image3} sx={{ width: { xs: "100%", sm: "50%" } }} />
                <Box>
                    <Typography sx={{ fontFamily: 'lora', fontSize: { xs: "24px", lg: "26px" }, lineHeight: { xs: "32px", lg: "35px" }, fontWeight: 600 }}>
                        Execute
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary', my: 1 }}>
                        Turn the decision into a practical roadmap, focused sprints, and clear ownership.
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: { xs: "column", sm: "row" }, alignItems: 'center', justifyContent: 'center', gap: { sm: "64px", xs: "24px" }, bgcolor: 'background.paper', borderRadius: 2, padding: { lg: "32px", xs: "20px" }, border: "1px solid #DDDEE8", marginInline: 'auto' }}>
                <Box component="img" src={image4} sx={{ width: { xs: "100%", sm: "50%" } }} />
                <Box>
                    <Typography sx={{ fontFamily: 'lora', fontSize: { xs: "24px", lg: "26px" }, lineHeight: { xs: "32px", lg: "35px" }, fontWeight: 600 }}>
                        Prove
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary', my: 1 }}>
                        Track evidence of changed conditions, review what improves, and retain learning for the next decision.
                    </Typography>
                </Box>
            </Box>
        </Box>
    </Box>
}