"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  SvgIcon,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const ZOOM = {
  url: "https://osu.zoom.us/j/98517350824?pwd=1ePql7QGBGjAaoXwobN5r2UD10Jy3Q.1",
  details: [
    { label: "Meeting ID", value: "985\u00a01735\u00a00824" },
    { label: "Password", value: "919834" },
  ],
};

const newTab = { target: "_blank", rel: "noopener noreferrer" };

/** Zoom's camera mark, drawn inline so no outside image has to load. */
function ZoomLogo({ size }: { size: number }) {
  return (
    <SvgIcon viewBox="0 0 48 48" sx={{ width: size, height: size }}>
      <rect width="48" height="48" rx="11" fill="#0b5cff" />
      <path
        fill="#fff"
        d="M9 17.5h15.5a5 5 0 0 1 5 5v8H14a5 5 0 0 1-5-5zM31.5 22.2l5.9-4.4c.7-.5 1.6 0 1.6.8v10.8c0 .8-.9 1.3-1.6.8l-5.9-4.4z"
      />
    </SvgIcon>
  );
}

/**
 * Opens a dialog with the Zoom details. Still a real link to the meeting,
 * so it works without JavaScript and for open-in-new-tab.
 */
export default function ZoomJoinButton() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button
        href={ZOOM.url}
        {...newTab}
        aria-haspopup="dialog"
        onClick={(e: React.MouseEvent) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          setOpen(true);
        }}
        startIcon={<ZoomLogo size={24} />}
        sx={{ px: "1.75rem", mt: 4 }}
      >
        Join on Zoom
      </Button>

      <Dialog
        open={open}
        onClose={close}
        maxWidth="xs"
        fullWidth
        aria-labelledby="zoom-dialog-title"
      >
        <IconButton
          onClick={close}
          aria-label="Close"
          sx={{ position: "absolute", top: 8, right: 8 }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent sx={{ px: { xs: 3, sm: 4 }, py: 4, textAlign: "center" }}>
          <Box sx={{ mb: 2 }}>
            <ZoomLogo size={72} />
          </Box>
          <Typography id="zoom-dialog-title" variant="h4" component="h2">
            Join us on Zoom
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
            Every information session uses this same link.
          </Typography>

          <Box
            component="dl"
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              my: 3,
              py: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            {ZOOM.details.map(({ label, value }) => (
              <div key={label}>
                <Typography
                  variant="body2"
                  component="dt"
                  sx={{ color: "text.secondary" }}
                >
                  {label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontWeight: 700 }}>
                  {value}
                </Typography>
              </div>
            ))}
          </Box>

          <Button
            href={ZOOM.url}
            {...newTab}
            onClick={close}
            endIcon={<OpenInNewIcon />}
            fullWidth
          >
            Open Zoom
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
