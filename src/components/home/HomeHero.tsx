import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"
import chatIcon from '../../assets/message-circle-more.svg'
import search from '../../assets/search.svg'
import gitBranch from '../../assets/git-branch.svg'
import listChecks from '../../assets/list-checks.svg'
import chart from '../../assets/chart-bar-increasing.svg'

export default function HomeHero() {
    return <Box sx={{ paddingInline: { xs: "16px", lg: "80px" }, paddingBlock: { xs: "40px", lg: "60px" } }}>
        <Box sx={{ bgcolor: 'secondary.light', borderRadius: "24px", paddingTop: { xs: "32px", lg: "75px" }, paddingInline: { xs: "16px", lg: "60px" } }}>

            <Box sx={{ display: "flex", flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, textAlign: "center", paddingBottom: "32px" }}>
                <Typography sx={{ fontWeight: 600, fontSize: { lg: "13px", xs: "12px" }, lineHeight: { lg: "20px", xs: "18px" }, letterSpacing: 1, color: '#049E95' }}>
                    AI-Powered Executive Management & Organizational Transformation
                </Typography>
                <Typography sx={{ fontWeight: 600, fontFamily: 'lora', fontSize: { lg: "60px", xs: "40px" }, lineHeight: { lg: "72px", xs: "48px" }, letterSpacing: 1, marginInline: { md: "18%", xs: "2%" } }}>
                    From complex challenge to measurable change.
                </Typography>
                <Typography sx={{ marginBlock: "16px", marginInline: { md: "25%", xs: "2.5%" }, fontSize: { xs: "16px", md: "18px" }, lineHeight: { xs: "26px", md: "28px" }, color: 'text.secondary' }}>
                    PEACEful CEO helps leaders diagnose what is blocking progress, decide what needs to change, turn that into accountable action, and measure whether conditions improve.
                </Typography>
                <Typography variant="subtitle2" sx={{ display: { md: 'block', xs: 'none' }, marginInline: { xs: "2%", md: "22%" } }}>
                    Start with one consequential Strategic Challenge. Keep the evidence, decisions, execution and learning connected from diagnosis through to measurable results.
                </Typography>
                <Box sx={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: 'center', marginBlock: { xs: "16px", lg: "24px" } }}>
                    <Button startIcon={<Box component="img" src={chatIcon} alt="chat icon" />} variant="contained" sx={{ width: { xs: "100%", sm: "initial" } }}>
                        Start the Free PEACEful CEO Diagnostic
                    </Button>
                    <Button variant="outlined" sx={{ width: { xs: "100%", sm: "initial" } }}>
                        See How PEACEful CEO Works
                    </Button>
                </Box>
                <Typography variant="body2" >
                    Private by design · About 8–10 minutes · No credit card
                </Typography>
            </Box>

            <Grid container spacing={{ xs: 1 }} sx={{ paddingTop: "30px" }}>
                <Grid size={{ md: 3, xs: 6 }} sx={{ display: "flex" }}>
                    <Box sx={{ bgcolor: "white", borderTopLeftRadius: "16px", borderTopRightRadius: "16px", flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'stretch' }}>
                        <Button sx={{ width: "100%", bgcolor: 'primary.dark', padding: "16px", borderBottomLeftRadius: 0, borderBottomRightRadius: 0, justifyContent: 'flex-start' }} startIcon={<Box component="img" src={search}></Box>} />
                        <Typography variant="h6" sx={{ padding: "16px 16px 8px 16px" }}>
                            01 Diagnose
                        </Typography>
                        <Typography variant="subtitle1" sx={{ color: "text.secondary", padding: "0 16px 32px 16px" }}>
                            Make the challenge clear
                        </Typography>
                    </Box>
                </Grid>
                <Grid size={{ md: 3, xs: 6 }} sx={{ display: "flex" }}>
                    <Box sx={{ bgcolor: "white", borderTopLeftRadius: "16px", borderTopRightRadius: "16px", flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'stretch' }}>
                        <Button sx={{ width: "100%", bgcolor: 'primary.dark', padding: "16px", borderBottomLeftRadius: 0, borderBottomRightRadius: 0, justifyContent: 'flex-start' }} startIcon={<Box component="img" src={gitBranch}></Box>} />
                        <Typography variant="h6" sx={{ padding: "16px 16px 8px 16px" }}>
                            02 Decide
                        </Typography>
                        <Typography variant="subtitle1" sx={{ color: "text.secondary", padding: "0 16px 32px 16px" }}>
                            Choose what needs to change
                        </Typography>
                    </Box>
                </Grid>
                <Grid size={{ md: 3, xs: 6 }} sx={{ display: "flex" }}>
                    <Box sx={{ bgcolor: "white", borderTopLeftRadius: "16px", borderTopRightRadius: "16px", flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'stretch' }}>
                        <Button sx={{ width: "100%", bgcolor: 'primary.dark', padding: "16px", borderBottomLeftRadius: 0, borderBottomRightRadius: 0, justifyContent: 'flex-start' }} startIcon={<Box component="img" src={listChecks}></Box>} />
                        <Typography variant="h6" sx={{ padding: "16px 16px 8px 16px" }}>
                            03 Execute
                        </Typography>
                        <Typography variant="subtitle1" sx={{ color: "text.secondary", padding: "0 16px 32px 16px" }}>
                            Turn decisions into owned action
                        </Typography>
                    </Box>
                </Grid>
                <Grid size={{ md: 3, xs: 6 }} sx={{ display: "flex" }}>
                    <Box sx={{ bgcolor: "white", borderTopLeftRadius: "16px", borderTopRightRadius: "16px", flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'stretch' }}>
                        <Button sx={{ width: "100%", bgcolor: 'primary.dark', padding: "16px", borderBottomLeftRadius: 0, borderBottomRightRadius: 0, justifyContent: 'flex-start' }} startIcon={<Box component="img" src={chart}></Box>} />
                        <Typography variant="h6" sx={{ padding: "16px 16px 8px 16px" }}>
                            04 Prove
                        </Typography>
                        <Typography variant="subtitle1" sx={{ color: "text.secondary", padding: "0 16px 32px 16px" }}>
                            See whether conditions improve
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    </Box>
}