---
name: Skillful
description: A DBT diary card that feels like a well-made tracker app, private on the person's own device.
colors:
  ground: '#f6f6fa'
  surface: '#ffffff'
  sunken: '#f0eff8'
  sunken-hover: '#e6e4f5'
  line: '#e3e2ee'
  ink: '#1f2330'
  muted: '#5d6174'
  accent: '#6450f0'
  accent-hover: '#5541e0'
  accent-ink: '#ffffff'
  accent-soft: '#ece9fe'
  accent-text: '#5543de'
  chart: '#6450f0'
  crisis: '#b9452a'
  crisis-soft: '#fdf0eb'
  danger: '#b42335'
  danger-soft: '#fdecee'
  ok: '#1f7a55'
  ground-dark: '#181b26'
  surface-dark: '#222634'
  sunken-dark: '#2d3243'
  sunken-hover-dark: '#363c4f'
  line-dark: '#363b4d'
  ink-dark: '#eceef6'
  muted-dark: '#a5a9bb'
  accent-dark: '#9c8fff'
  accent-hover-dark: '#b0a5ff'
  accent-ink-dark: '#15131f'
  accent-soft-dark: '#2b2850'
  accent-text-dark: '#b4aaff'
  chart-dark: '#8f81fb'
  crisis-dark: '#ff9f84'
  crisis-soft-dark: '#3a231e'
  danger-dark: '#ff8b98'
  danger-soft-dark: '#3b1f25'
  ok-dark: '#6fd3a4'
typography:
  wordmark:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 900
    lineHeight: 1.4
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1.75rem'
    fontWeight: 800
    lineHeight: 1.25
  headline-sm:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 800
    lineHeight: 1.33
  title:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 800
    lineHeight: 1.25
  body:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 700
    lineHeight: 1.375
  label-sm:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 700
    lineHeight: 1.43
  group-label:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 800
    lineHeight: 1.33
    letterSpacing: '0.025em'
  numeral:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 800
    lineHeight: 1.5
    fontFeature: '"tnum" 1'
  caption:
    fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 700
    lineHeight: 1.33
rounded:
  bar: '4px'
  cell: '0.5rem'
  row: '0.75rem'
  field: '1rem'
  card: '1.25rem'
  tabbar: '1.5rem'
  sheet: '1.75rem'
  pill: '9999px'
spacing:
  grid-gap: '3px'
  xs: '4px'
  choice-gap: '6px'
  sm: '8px'
  md: '12px'
  gutter: '16px'
  card-pad: '16px'
  card-pad-wide: '20px'
  section: '20px'
  page-end: '40px'
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.accent-ink}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 20px'
    height: '44px'
  button-primary-hover:
    backgroundColor: '{colors.accent-hover}'
  button-secondary:
    backgroundColor: '{colors.sunken}'
    textColor: '{colors.ink}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 20px'
    height: '44px'
  button-secondary-hover:
    backgroundColor: '{colors.sunken-hover}'
  button-danger:
    backgroundColor: '{colors.danger-soft}'
    textColor: '{colors.danger}'
    rounded: '{rounded.pill}'
    padding: '0 20px'
    height: '44px'
  choice-pill:
    backgroundColor: '{colors.sunken}'
    textColor: '{colors.ink}'
    typography: '{typography.numeral}'
    rounded: '{rounded.pill}'
    height: '44px'
  choice-pill-selected:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.accent-ink}'
  card:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.card}'
    padding: '{spacing.card-pad}'
  field:
    backgroundColor: '{colors.sunken}'
    textColor: '{colors.ink}'
    rounded: '{rounded.field}'
    padding: '0 16px'
    height: '48px'
  field-focus:
    backgroundColor: '{colors.surface}'
  day-chip:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.muted}'
    rounded: '{rounded.field}'
    height: '64px'
  day-chip-selected:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.accent-ink}'
  nav-item-active:
    backgroundColor: '{colors.accent-soft}'
    textColor: '{colors.accent-text}'
    rounded: '{rounded.pill}'
    height: '44px'
  tab-bar:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.muted}'
    typography: '{typography.caption}'
    rounded: '{rounded.tabbar}'
    height: '64px'
  crisis-chip:
    backgroundColor: '{colors.crisis-soft}'
    textColor: '{colors.crisis}'
    typography: '{typography.label-sm}'
    rounded: '{rounded.pill}'
    padding: '0 14px'
    height: '44px'
  week-cell:
    backgroundColor: '{colors.sunken}'
    textColor: '{colors.ink}'
    rounded: '{rounded.cell}'
    height: '44px'
    width: '24px'
  sheet:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.sheet}'
    padding: '16px 20px 20px'
---

# Design System: Skillful

## Overview

**Creative North Star: "The Pocket Diary Card"**

Skillful plays the tracker-app standard straight, on purpose. The paper diary card is the content; the craft bar is Daylio, Bearable and Apple Health. A cool off-white ground holds white rounded cards with a soft, low shadow; everything the person touches is a pill or a rounded chip; one soft violet says "this is the one you chose." Nothing is decorative, nothing is novel, and nothing grades the person. The calm comes from familiarity: it should feel like an app they already know how to use, at night, tired, one-handed.

The system refuses three things the category drifts toward: the clinical form (grey boxes, red headers, one long undivided scroll), wellness-app cuteness (mascots, emoji, confetti, streaks), and the techy dashboard. Colour is quiet so that the two colours with jobs, the violet of a choice and the coral of the crisis line, are never confused with anything else.

Dark theme is a first-class twin, not an inversion: a deep blue-grey ground, surfaces that rise by getting lighter, and the same violet lifted for contrast.

Motion is quiet and quick. Colour, background and border changes transition over 150ms; press feedback scales buttons to 98% and pills to 95%. The single authored moment is **settle**: when a choice pill becomes selected it scales 0.9, 1.04, 1 over 220ms on `cubic-bezier(0.16, 1, 0.3, 1)`. Under `prefers-reduced-motion: reduce`, every animation and transition collapses to 0.01ms and CSS smooth scrolling is turned off.

**Key Characteristics:**

- White rounded cards (20px) on a cool off-white ground, one soft ambient shadow.
- Pills everywhere a finger lands, at least 44px tall.
- One violet accent for choice, current place and primary action.
- A calm coral reserved for the 988 / 911 crisis line.
- Nunito for everything; tabular figures for every number.
- One authored motion moment: a chosen answer settles into place.

## Colors

A cool, nearly neutral palette with one soft violet and one calm coral, mirrored token-for-token in a dark theme.

### Primary

- **Choice Violet** (#6450f0 light / #9c8fff dark): fills a selected rating pill, the selected day chip, a selected filter, and the primary button. Hover deepens to #5541e0 (light) or lifts to #b0a5ff (dark). Text on it is `accent-ink` (#ffffff / #15131f).
- **Violet Wash** (#ece9fe / #2b2850) with **Violet Text** (#5543de / #b4aaff): the quieter form of the same signal, for the current tab or header nav item, the settings cog when active, finished section-jump chips, and the live meaning line under a rating ("Rather strong").
- **Chart Violet** (#6450f0 light / #8f81fb dark): the single series colour for History lines, points and weekly bars. It sits one step apart from the dark accent so a chart never reads as a control. Validated with the dataviz palette script against both surfaces.

### Tertiary

- **Crisis Coral** (#b9452a / #ff9f84) on **Coral Wash** (#fdf0eb / #3a231e): the 988 chip in the header, the crisis line under the suicidal-thoughts rating, and the 988 / 911 links in the footer and lock screen. Calm, warm, never alarm red.

### Neutral

- **Cool Ground** (#f6f6fa / #181b26): the page behind everything, and the translucent sticky header.
- **Card White** (#ffffff / #222634): cards, sheets, the tab bar, unselected day chips and filter chips.
- **Sunken** (#f0eff8 / #2d3243), hover **#e6e4f5 / #363c4f**: unselected pills, secondary buttons, input wells, week-grid cells.
- **Hairline** (#e3e2ee / #363b4d): input borders, list dividers, the footer rule.
- **Ink** (#1f2330 / #eceef6): all primary text.
- **Muted** (#5d6174 / #a5a9bb): secondary text, inactive tabs, group labels, hints.

### Status

- **Danger** (#b42335 / #ff8b98) on **Danger Wash** (#fdecee / #3b1f25): destructive buttons (clear week, clear all data, remove PIN) and error lines only.
- **Done Green** (#1f7a55 / #6fd3a4): the small check beside "Saved" and confirmations in Settings. Text-size use only, never a fill.

### Named Rules

**The One Violet Rule.** Violet means "chosen, current, or recorded": a selected pill, the selected day, the active tab, the primary action, a filled-day dot, and the week grid's intensity wash. It never decorates a heading, border, icon or background panel.

**The Coral Is Only For Help Rule.** Crisis Coral appears only on the 988 / 911 crisis line. No warning, error, high rating or empty day ever borrows it; errors use Danger.

**The No Grading Rule.** No red, amber or green is ever mapped to a rating, an urge or a skill count. High numbers look like more violet, not like a problem.

## Typography

**All roles:** Nunito (self-hosted variable, weights 200-1000), falling back to `ui-rounded, system-ui, sans-serif`. A rounded humanist sans that reads friendly without being cute, carried at heavy weights (700-900) for anything tappable or titled and regular weight only for running text.

### Hierarchy

- **Wordmark** (900, 1.25rem, tight tracking): "Skillful" in the header and, at 1.5rem, the lock screen. Never translated.
- **Headline** (800, 1.75rem, 1.25): the Today question, "How was Thursday?". Balanced wrapping.
- **Headline Small** (800, 1.5rem): page titles on Week (with tabular date range), Not Found, and the lock screen.
- **Title** (800, 1.125rem, 1.25): card and sheet titles.
- **Body** (400, 1rem, 1.5): running text, hints, footer. Muted colour for supporting lines at 0.875rem.
- **Label** (700, 1rem): field labels, rating legends, button text. **Label Small** (700, 0.875rem) for chips, filters and segmented controls.
- **Group Label** (800, 0.75-0.875rem, uppercase, +0.025em, muted): the heading of a group of rows, as a table column-group header in the week grid, a fieldset legend in Settings, or a module heading above a skills list. It is the heading of its group, never a line above another heading.
- **Numeral** (800, tabular figures): rating pills, day-chip dates, grid cells, PIN pad (1.5rem), chart values.
- **Caption** (700, 0.75rem): tab-bar labels, day-chip weekday, chart tooltips.

**The Tabular Rule.** Every number a person compares (ratings, dates, counts, times) sets in tabular figures so columns line up like the paper card.

## Layout

Single column, phone first. Content sits in a centred column (max 42rem) with a 16px gutter; sheets cap at 28rem on wider screens. A 4px base rhythm: 6px between pills in a row, 12px inside card headers, 16px between stacked cards and as card padding (20px from 640px up), 20px between field groups inside a card, 40px before the footer.

- **Header:** sticky, 56px, translucent ground with background blur and a hairline; wordmark left, 988 chip and settings cog right. From 640px the main nav moves up into the header as pills.
- **Bottom tab bar** (below 640px): fixed, 64px plus safe-area inset, four equal columns (Today, Week, Skills, History), icon over caption. The page reserves 88px plus inset beneath it; `scroll-padding` keeps focused fields clear of both bars.
- **Rating rows:** 0-5 ratings are a six-column grid of equal pills; 0-7 skill use wraps to four columns.
- **Day strip:** seven equal 64px chips with week arrows above.
- **Week grid:** a fixed-layout table, 3px cell spacing, row labels in the first column and seven day columns that must fit at 320px.
- **Breakpoints:** 360px (week-grid row labels grow from 0.75rem to 0.875rem); 640px (tab bar becomes header nav, bottom sheet becomes centred dialog, card padding grows).
- **Print:** landscape, 8mm margins, white page, the week set at 8.5px to read like the paper card.

## Elevation & Depth

Lifted, but barely. Surfaces separate from the ground with one soft ambient shadow; nothing floats high, and dark theme deepens the shadow while lifting surface colour.

**Shadow Vocabulary**

- **card** (`0 1px 2px rgb(31 35 48 / 0.04), 0 4px 14px rgb(31 35 48 / 0.06)` light; `0 1px 2px rgb(0 0 0 / 0.3), 0 6px 18px rgb(0 0 0 / 0.25)` dark): cards, day chips, filter and section-jump chips, the selected segment, sheets, tooltips, the Saved / next-day footer buttons.
- **tab-bar** (`0 -4px 20px rgb(31 35 48 / 0.08)` light; `0 -4px 20px rgb(0 0 0 / 0.35)` dark): the bottom tab bar only, casting upward.
- **Scrim:** sheets dim the page with black at 40%.

**The One Shadow Rule.** There is one card shadow and it is soft and ambient. No hard offset shadows, no coloured glows, no stacked elevations.

## Shapes

Round all the way down. Anything tappable is a full pill (9999px) or a rounded chip; containers use generous radii that shrink as the element gets smaller: sheet 28px, tab bar top 24px, card 20px, input wells and day chips 16px, list rows 12px, grid cells and tooltips 8px, chart bars 4px on top only. Borders are rare: a hairline on inputs and list dividers, nothing on cards. Icons are authored line icons on a 24px grid with a 2px round stroke.

## Components

### Buttons

Soft pills that never shout. Full-pill shape, 44px minimum height, 20px side padding, Label weight. **Primary** is Choice Violet with white text, deepening on hover; one per view at most. **Secondary** is Sunken with ink; **Ghost** is transparent, Sunken on hover; **Danger** is Danger Wash with Danger text, darkening slightly on hover. All press down to 98% scale; disabled drops to 50% opacity with a not-allowed cursor.

### Choice pills (ChoiceGroup / RatingPills)

The signature control: a row of equal pills inside a `fieldset` with a real `legend`. Unselected pills are Sunken with ink numerals; the selected pill fills violet and plays the settle animation. **Tapping the selected pill again clears it**, as on the paper card. Pills are 44px tall (48px for the large size), press to 95% scale, and carry a spoken label ("3, Rather strong"). The rating's meaning appears in Violet Text at the right of the legend, announced politely.

### Cards

Plain white sections with the card radius and shadow, 16px padding (20px from 640px), an optional Title with a muted one-line description and a right-aligned action. Each card is a `section` labelled by its title, with scroll margin so jump links land below the header.

### Inputs

Sunken wells with a hairline border and 16px radius, 48px tall (textareas from 96px, resizable). Focus lifts the well to Card White, turns the border violet and adds a 3px violet ring at 30%. Labels sit above in Label weight; hints below in muted 0.875rem. The caret is violet.

### Navigation

**Bottom tab bar:** Card White, 24px top radius, upward shadow; active tab is Violet Text, inactive Muted. **Header nav** (640px+): pills, active in Violet Wash. **Day strip:** 64px chips showing weekday caption and tabular date; selected fills violet; a 6px dot marks a filled day (violet, or white on the selected chip); today with no entry gets a muted ring. **Section jump chips:** pills with the card shadow that turn Violet Wash once their section is done. **Segmented control:** a Sunken pill track whose selected segment is a Card White pill with the card shadow.

### Sheets

Built on native `<dialog>` with `showModal()`: a bottom sheet with 28px top corners and safe-area padding on phones, a centred 28rem dialog from 640px. Title plus a 44px round close button; Escape and backdrop click both close; height caps at 85% of the viewport with contained overscroll.

### Week grid

The paper card, tappable. Each cell is a Sunken 8px-radius button at least 24px wide and 44px tall, so seven days fit on a 320px phone while every cell keeps a full-height target. A rating tints the cell with violet mixed into Sunken in proportion to its value (up to 55%); checks show the line check icon; times set smaller and tighter. Tapping a cell opens that field in a sheet. Group labels head each block of rows.

### Crisis line

The 988 chip in the header (Coral Wash pill with phone icon, 44px tall, with a screen-reader sentence), a coral line under the suicidal-thoughts rating, and the 988 / 911 links in the footer and lock screen. Always a real `tel:` link.

### Charts

One Chart Violet series: a 2px line with 8px points ringed in the surface colour, a 1px hairline baseline, weekly bars with 4px top corners, and an ink tooltip with surface-coloured text.

## Do's and Don'ts

### Do:

- **Do** keep every tap target at least 44px tall; the only width exception is week-grid cells (at least 24px wide, 44px tall) so seven days fit on a phone.
- **Do** let a second tap on a selected choice clear it, in every ChoiceGroup.
- **Do** build sheets and dialogs on native `<dialog>` with `showModal()`, Escape and backdrop-click close.
- **Do** use Choice Violet (#6450f0 / #9c8fff) only for what is chosen, current or recorded, and for the one primary action.
- **Do** keep the 988 crisis line visible in the header and next to the suicidal-thoughts rating, in Crisis Coral (#b9452a / #ff9f84).
- **Do** set every compared number in tabular figures.
- **Do** define every colour as a semantic token with both a light and a dark value.

### Don't:

- **Don't** use Crisis Coral for errors, warnings, high ratings or anything other than the crisis line.
- **Don't** map ratings, urges or skill counts to red, amber or green; the app records, it never grades.
- **Don't** add a second accent hue, gradients, coloured glows or hard offset shadows.
- **Don't** add mascots, emoji, confetti, streak counters or celebratory motion.
- **Don't** put a small uppercase line above a headline; group labels head groups of rows and nothing else.
- **Don't** add motion beyond 150ms colour transitions, press scale and the 220ms settle.
- **Don't** use system or display faces alongside Nunito.
