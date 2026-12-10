import { Box, Container, Skeleton, Typography } from "@mui/material";

// Same title block, search box and card grid as RecruiterDirectory.
export default function RecruiterDatabaseLoading() {
  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 5 } }}>
      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography variant="overline" component="p" sx={{ color: "primary.main" }}>
          Members
        </Typography>
        <Typography variant="h3" component="h1">
          Recruiter Database
        </Typography>
        <Skeleton sx={{ maxWidth: "62ch", mt: 1 }} />
      </Box>
      <Skeleton variant="rectangular" sx={{ height: 56 }} />
      <Box
        sx={{
          mt: 7,
          display: "grid",
          gap: 2,
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
        }}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} variant="rectangular" sx={{ height: 220 }} />
        ))}
      </Box>
    </Container>
  );
}
