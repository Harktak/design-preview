# Harktak design preview — admin and owner consoles

A clickable prototype of the 53 admin and owner screens (18 Dec 2026 set).
Static HTML and CSS only: no build step, no data, nothing to install.

Open `index.html` (the admin sign-in) and walk the flows. A fixed helper bar sits at the
bottom of every screen:

- **Back** — return to the screen you came from
- **All 53 screens** — jump list, grouped admin and owner, plus the other states of the current screen
- **Owner site / Admin site** — switch between the two consoles
- **− / + / Fit** — zoom the 1440 x 900 frame to your window

Controls that lead to another screen are real links. Controls that change something on the
same screen (search, filters, pagination, period chips, Enable/Reactivate, switches) or that
produce a file are outlined in a dashed amber line; tapping one explains why it does not
navigate. Nothing here is wired to a backend.

Source: `harktak-admin-owner-screens-v2.zip` — `html/` frames, `app.css` and the design's own
markup kept exactly as delivered. The prototype layer is `proto.css` and `proto.js`, plus the
helper bar markup and the link wrappers added to each page.

Published with GitHub Pages from the `main` branch root.
