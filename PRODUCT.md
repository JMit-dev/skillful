# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19 + TypeScript (strict), Vite, React Router, Tailwind CSS, Zod, Vitest + Testing Library, Playwright. Installable PWA. Static hosting only: no backend, no accounts, no analytics, no third-party requests.

## Users

People in a DBT (Dialectical Behavior Therapy) skills group who keep a weekly diary card. Built around one adult skills group's card and skill numbering, but worded so anyone in a DBT group using the same card can use it.

They fill it in once a day, usually on a phone, often at night or when tired, upset, or short on time. Once a week they review the week and show it to a skills trainer or therapist in group.

## Product Purpose

Skillful is a digital DBT diary card. It replaces the paper card and the group's existing phone version with something faster to fill out, easier to read, and kinder to look at. Success means people actually fill it out every day, and the weekly card is ready to show in group without any extra work.

## Positioning

Private by construction. Everything lives on the person's own device, with no login, no server, and nothing sent anywhere unless they export it themselves. It matches the paper card field for field, so it works alongside what the group already uses, and it adds what paper and the group's site can't: a tappable week grid, skill descriptions, history and trends, and an optional privacy screen.

## Operating Context

- Daily entry on a phone, one-handed, in under a minute on a normal day.
- Weekly review in group: the week shown on a phone or printed as a one-page card for a skills trainer.
- The paper card (Program Manual Appendix P, "Diary Card Template") is the reference layout. The printed week should read like it.
- Some people already have data in the group's phone card. Skillful imports its backup files (`{"kind":"dbt-diary-card","data":{"dbtm-diary:YYYY-MM-DD":{days,week}}}`).

## Capabilities and Constraints

**Daily fields (Mon–Sun):**

- Highest urge to: suicidal thoughts (SI), self-harm, plus 2 custom urges (0–5)
- Actions: self-harm, plus 2 custom actions (yes/no)
- Alcohol/drugs: urge (0–5), amount and type (text)
- Meds taken as prescribed (yes / no / not taking)
- Sleep: time went to sleep, time woke up
- Emotions: physical misery, sadness, fear, shame & guilt, anger, joy, love (0–5)
- Skill use today (0–7), the "R" ✔ column from the paper card, and skills practiced (31 numbered skills in 4 modules)

**Weekly fields:** belief I can change or regulate my emotions, thoughts and actions (0–5 each), urge to quit therapy (0–5), behavior to increase, behavior to decrease, homework, how often it was filled out (daily, 4–6x, 2–3x, once; worked out from the data). For the printed card only: name and date started (optional).

**Scales:** 0–5 means Not at all, A little bit, Somewhat, Rather strong, Very strong, Extremely strong. 0–7 skill use goes from "Not thought about or used" up to "Didn't try, used them, helped".

**Features:** daily entry, week grid with tappable cells, searchable skills reference, history and trends, JSON export and import (including the group site's format), printable week, optional local PIN (a privacy screen, not encryption), settings (which fields and skills show, light/dark, clear all data), offline PWA.

**Parity requirement:** Skillful must do everything the group's phone diary card does, and more. Its full feature list:

- Day tabs Mon–Sun with a mark on filled days, and previous/next week arrows
- Every card field, with the "how to rate" 0–5 legend; tapping a rating again clears it
- Autosave on every tap, with a "last saved" time
- Custom urges and actions (2 of each) added to every day
- Whole-week view: a day-field grid plus a skills-practiced grid
- Weekly section and an automatic "how often you filled this out" count
- Print or save as PDF; save a copy (JSON); restore a copy; clear this week
- Privacy notice and "keep it from getting lost" tips (add to home screen, no private windows, iPhone storage eviction)
- 988 crisis line next to SI and in the footer

**Constraints:** data stays in localStorage only. Weeks run Monday to Sunday, as on the card. Custom urge and action names are stored per week so renaming one never rewrites past weeks.

## Brand Commitments

- Name: **Skillful**.
- Voice: warm and plain. Short, kind, everyday words. No clinical terms beyond what's on the card, no cheerleading, no guilt about missed days.
- Honest about privacy: say plainly where data lives and what the PIN does and doesn't protect.
- Crisis line stays visible: "call or text 988, or call 911" next to the SI rating and in a fixed spot in the app.
- No program or hospital name, logo, or branding. Skillful is independent of the group's provider.
- Look: the familiar tracker-app standard, chosen on purpose (December 2026). Clean rounded cards, one soft accent colour, bottom tab bar, played straight with no novelty. The craft bar is Daylio, Bearable, and Apple Health / Fitness.
- Avoid: cutesy wellness-app touches (mascots, emoji, confetti, streak pressure), techy dashboards, and an unstyled-form plainness.

## Evidence on Hand

- The paper card template (Appendix P) and the group's phone card, studied in December 2026. Notes on fields and pain points are in the build brief (untracked).
- No testimonials, usage numbers, or clinical claims exist. Don't invent any.

## Product Principles

1. **Fast on a bad day.** The most common entry has to be quick when the person is exhausted or upset: big targets, few decisions, autosave.
2. **Matches the card.** Same fields, same numbering, same scales as the paper card, so nothing gets lost moving between them.
3. **Private by default, honest about limits.** Nothing leaves the device unless the person chooses to export it, and the UI never overstates its protection.
4. **No judgment.** Empty days, high urges, and low skill use are shown neutrally. The app records; it never grades.
5. **Ready for group.** The weekly view and printout are always ready to show a trainer without reformatting.

## Accessibility & Inclusion

WCAG 2.2 AA: real labels, full keyboard navigation, visible focus, good contrast in both themes, touch targets of at least 44px, respects reduced motion. Phone width comes first.
