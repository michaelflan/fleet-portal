# Xtract Fleet Activation Portal

Self-serve fleet onboarding for Samsara, Lytx, Netradyne, and Geotab.
Live at xtract360.com/fleet-activation (Webflow).

## Architecture

Webflow contains a 3-line loader only. Everything else lives in this repo:

```
Webflow page (never changes)          GitHub Pages (source of truth)
┌────────────────────────────┐        ┌─────────────────────────────┐
│ <div id="xtr-portal-root"> │  ───►  │ portal.js                   │
│ <script src=".../portal.js"│        │  - injects CSS              │
└────────────────────────────┘        │  - renders portal HTML      │
                                      │  - all form logic           │
                                      │  - Zapier webhook           │
                                      └─────────────────────────────┘
```

## Why

The previous setup pasted ~60KB of code into Webflow custom code on every
change. Slow, error-prone, no version history. Now:

- Updates are a single file push to this repo
- Live within ~10 minutes (GitHub Pages cache)
- Webflow is never touched again
- Git history means every change is tracked and reversible

## How to update

1. Ask Claude for the change in the working conversation
2. Claude edits portal.js and provides the updated file (or pushes directly)
3. Replace portal.js in this repo (drag and drop on github.com works)
4. Done. Live in under 10 minutes. No Webflow, no Cowork.

## Data flow

Form submit → POST to Zapier webhook → Code step parses JSON →
formatted Slack message in #fleet-activations

API tokens are never sent to the webhook. They are replaced with
***PROVIDED*** before posting. (Note: actual credential handling is a
Phase 2 backend item.)

## Direct links per provider

- /fleet-activation?provider=samsara
- /fleet-activation?provider=lytx
- /fleet-activation?provider=netradyne
- /fleet-activation?provider=geotab

Page is noindexed. Links are sent individually to fleets by the team.
