# Kestrel in-use recordings

Real interactions on the Kestrel template (route `/en/preview/templates/kestrel-agent-marketing`, preview toolbar hidden, template fills the frame). Recorded with puppeteer-core + system Chrome via CDP screencast. Rendered 1920x1080, 30 fps, H.264 CRF 18, no audio. The mouse cursor is NOT in the video; overlay it using the action log. Each `<clip>.json` holds `actions` with `t` (seconds), `action` (start / move / click / end), `x`, `y` in final 1920x1080 pixels. Cursor path between actions is an ease-in-out move (the click moment is when the cursor arrives).

Stills are PNG, 2880x1620 (2x of the 1440 layout), end state of each clip.

| File | What it shows | Duration | Interaction times (s) | Still |
|---|---|---|---|---|
| pricing-billing-toggle-light.mp4 | Pricing page, billing toggle Monthly to Annual; $19/$79 change to $15/$63 | 5.0 | click Annual 1.21 | pricing-billing-toggle-light-end.png |
| guardrail-rules-light.mp4 | Guardrail Engine pills; card crossfades per rule | 8.0 | click Compliance 1.21, Content Safety 3.61, Output Quality 6.01 | guardrail-rules-light-end.png |
| approval-signoff-light.mp4 | Approval Queue; "Approved" pill glows | 5.0 | click Approved 1.31 | approval-signoff-light-end.png |
| feature-modal-light.mp4 | Feature card "+" opens dialog, then closes | 7.0 | click + 1.22, dialog open 1.3 to 5.4, click close 5.41 | feature-modal-light-end.png (closed), feature-modal-light-modal-open.png (open, 1920x1080) |
| studio-steps-light.mp4 | Workflow Studio steps Connect Data / Trigger Rules / Route Approvals | 7.0 | click 1.21, 3.63, 6.01 | studio-steps-light-end.png |
| rbac-roles-dark.mp4 | Role-Based Access avatars, hover focuses member and role caption (dark) | 7.0 | hover 1.01, 3.01, 5.01 | rbac-roles-dark-end.png |

Logo mark (from KestrelLogo in the template source, 24x24 viewBox): `kestrel-mark.svg` (near-black) and `kestrel-mark-white.svg`. Wordmark is plain text "Kestrel" set in the template font, not exported.

Notes
- Frames come from screencast, so the video holds still frames while nothing changes; transitions are captured at about 60 Hz and resampled to 30 fps.
- The page is a dense 1440px layout; components are small in frame. For a closer look, push in on the click coordinates in post.
