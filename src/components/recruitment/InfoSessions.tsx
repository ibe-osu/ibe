import { Box, Button, Container, Typography } from "@mui/material";
import Reveal from "@/components/general/Reveal";

const SESSIONS = [
  { date: "Sunday, January 24", time: "12:00 – 12:45 PM" },
  { date: "Sunday, February 21", time: "2:00 – 2:45 PM" },
  { date: "Sunday, March 7", time: "2:00 – 2:45 PM" },
  { date: "Sunday, March 28", time: "4:00 – 4:45 PM" },
];

const ZOOM = {
  url: "https://osu.zoom.us/j/98517350824?pwd=1ePql7QGBGjAaoXwobN5r2UD10Jy3Q.1",
  meetingId: "985\u00a01735\u00a00824",
  password: "919834",
};

export default function InfoSessions() {
  return (
    <Box
      id="info-sessions"
      component="section"
      aria-labelledby="info-sessions-heading"
      sx={{
        py: { xs: 6, md: 9 },
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
            gap: { xs: 5, md: 8 },
            alignItems: "start",
          }}
        >
          <Reveal>
            <Typography
              id="info-sessions-heading"
              variant="h3"
              component="h2"
              sx={{ mb: 2 }}
            >
              2027 Virtual Information Sessions
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", maxWidth: "65ch", mb: 2 }}
            >
              Interested in learning more about Ohio State&rsquo;s Integrated
              Business and Engineering (IBE) Honors Program? Join our virtual
              information session to hear directly from current IBE students
              and program representatives.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", maxWidth: "65ch" }}
            >
              Learn about the program&rsquo;s unique opportunities, coursework,
              student community, and career outcomes. You&rsquo;ll also have
              the chance to ask questions during a live Q&amp;A session.
            </Typography>
            <Button
              component="a"
              href={ZOOM.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ px: "1.75rem", mt: 4 }}
            >
              Join on Zoom
            </Button>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 2 }}
            >
              Every session uses the same link. Meeting ID: {ZOOM.meetingId}.
              Password: {ZOOM.password}.
            </Typography>
          </Reveal>

          <Reveal>
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                m: 0,
                border: "1px solid",
                borderColor: "divider",
                px: { xs: 2.5, md: 3 },
                py: 1,
              }}
            >
              {SESSIONS.map((session) => (
                <Box
                  key={session.date}
                  component="li"
                  sx={{
                    py: 2,
                    "&:not(:last-of-type)": {
                      borderBottom: "1px solid",
                      borderColor: "divider",
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    component="p"
                    sx={{ fontWeight: 700, mb: 0.25 }}
                  >
                    {session.date}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {session.time} ET
                  </Typography>
                </Box>
              ))}
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
}
