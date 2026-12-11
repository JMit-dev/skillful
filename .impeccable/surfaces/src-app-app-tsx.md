---
version: 1
slug: 'src-app-app-tsx'
primary_target: 'src/app/App.tsx'
related_targets: []
---

Scope: the whole Skillful app (Today entry, Week grid, Skills, History, Settings, lock, print). Mode: operate. Audience and job: see PRODUCT.md. Parity with the group's diary card is required.

## Direction contract

THESIS: A diary card that feels like a well-made tracker app, not a hospital form. It refuses the category's clinical form (grey boxes, red headers, one long scroll) and the wellness-app cuteness, and plays the tracker standard straight at Daylio / Bearable / Apple Health craft.

OWN-WORLD: Cool off-white ground (#f7f7fb), white rounded cards (radius ~22px, soft offset shadow), ink #1f2330, muted secondary #6f7385, one soft violet accent (#6b5cf6) used for selection and primary actions only; pill-shaped 44px+ rating buttons; rounded day chips; bottom tab bar. Dark theme: deep blue-grey ground, raised card surfaces, same violet lifted for contrast. Nunito-family rounded sans for everything, tabular figures for numbers. Crisis line in a calm coral, never alarm red.

STORY: Open the app and Today's card is already on screen. Tap a pill for each rating; it saves instantly. Glance at the week grid to see the week as the paper card does, and tap a cell to fix it. Show the printout or the week screen in group.

FIRST VIEWPORT: Phone 390x844. Greeting line plus the day title ("How was Thursday?"), a row of day chips for the week with filled-day dots and week arrows, then stacked cards: Highest urge to (SI with 988 line, self-harm), each a row of six pills 0–5. Bottom tab bar: Today, Week, Skills, History; settings via the header.

FORM: canon ("The usual"), chosen by the user over the rolled tide-table direction. seed:fa31aa6c53a40b7c

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
