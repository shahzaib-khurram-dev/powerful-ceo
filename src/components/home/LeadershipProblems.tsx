import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"
import listImage from '../../assets/list-image.svg'
import listImage2 from '../../assets/list-image 2.svg'
import listImage3 from '../../assets/list-image 3.svg'
import listImage4 from '../../assets/list-image 4.svg'

export default function LeadershipProblems() {
    return <Box sx={{ bgcolor: 'background.paper', paddingInline: { xs: "16px", lg: "80px" }, paddingBlock: { xs: "40px", lg: "60px" } }}>
        <Box sx={{ width: { lg: "50%", xs: "100%" } }} >
            <Chip
                label="RECOGNIZE THE CHALLENGE"
                sx={{
                    bgcolor: 'white', color: "text.primary", fontSize: "13px", lineHeight: "20px", letterSpacing: '1px', fontWeight: 600,
                    paddingBlock: "6px", paddingInline: "12px", marginBottom: "20px"
                }} />
            <Typography sx={{ fontFamily: "lora", fontSize: { xs: "30px", lg: "40px" }, lineHeight: { xs: "39px", lg: "50px" }, marginBlock: "20px 16px", fontWeight: 600 }}>
                The hardest leadership problems do not arrive neatly defined.
            </Typography>
            <Typography sx={{ fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary', marginBottom: "48px" }}>
                Do not prescribe before you understand the problem.
            </Typography>
        </Box>
        <Grid container spacing={{ lg: "30px", xs: 1 }}>
            <Grid size={{ xs: 12, sm: 6 }} sx={{ bgcolor: 'white', borderRadius: 1, paddingInline: { xs: "20px", sm: "28px" }, paddingBlock: { xs: "20px", sm: "30px 0" }, border: "1px solid #DDDEE8" }}>
                <Box component='img' src={listImage} />
                <Typography sx={{ fontFamily: 'lora', fontWeight: 600, fontSize: '26px', lineHeight: "35px", my: "10px" }}>
                    Execution is Stalling
                </Typography>
                <Typography variant="subtitle1" sx={{ paddingBottom: "30px" }}>
                    Plans are moving, but the decisions and ownership needed for progress remain unclear.
                </Typography>
            </Grid>


            <Grid size={{ xs: 12, sm: 6 }} sx={{ bgcolor: 'white', borderRadius: 1, paddingInline: { xs: "20px", sm: "28px" }, paddingBlock: { xs: "20px", sm: "30px 0" }, border: "1px solid #DDDEE8" }}>
                <Box component='img' src={listImage2} />
                <Typography sx={{ fontFamily: 'lora', fontWeight: 600, fontSize: '26px', lineHeight: "35px", my: "10px" }}>
                    You have activity — not evidence
                </Typography>
                <Typography variant="subtitle1" sx={{ paddingBottom: "30px" }}>
                    Completed tasks do not yet tell you whether the underlying conditions are improving.
                </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }} sx={{ bgcolor: 'white', borderRadius: 1, paddingInline: { xs: "20px", sm: "28px" }, paddingBlock: { xs: "20px", sm: "30px 0" }, border: "1px solid #DDDEE8" }}>
                <Box component='img' src={listImage3} />
                <Typography sx={{ fontFamily: 'lora', fontWeight: 600, fontSize: '26px', lineHeight: "35px", my: "10px" }}>
                    The team is not truly aligned
                </Typography>
                <Typography variant="subtitle1" sx={{ paddingBottom: "30px" }}>
                    Agreement on the headline can hide different assumptions about causes and priorities.
                </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }} sx={{ bgcolor: 'white', borderRadius: 1, paddingInline: { xs: "20px", sm: "28px" }, paddingBlock: { xs: "20px", sm: "30px 0" }, border: "1px solid #DDDEE8" }}>
                <Box component='img' src={listImage4} />
                <Typography sx={{ fontFamily: 'lora', fontWeight: 600, fontSize: '26px', lineHeight: "35px", my: "10px" }}>
                    Change is losing momentum
                </Typography>
                <Typography variant="subtitle1" sx={{ paddingBottom: "30px" }}>
                    What looks like resistance may signal conditions that have not yet been understood.
                </Typography>
            </Grid>
        </Grid>
    </Box>
}