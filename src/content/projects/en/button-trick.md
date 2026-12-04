---
# kaynak: ulascanerturk.md §6 "Button Trick"; English translation of ../button-trick.md.
# Language-neutral fields (kind, status, featured, order, period) must match the Turkish entry.
# Translation approved by the lead on 2026-11-29.
title: 'Button Trick — One-Button Reflex Game'
summary: 'A reflex and focus game played with one big button, where the prompts try to trick you; iOS and Android, no account needed.'
kind: product
status: active
role: 'Design and development (personal project)'
period:
  start: 2026
tech:
  - Expo
  - React Native
  - TypeScript
  - Laravel
  - MySQL
  - React
  - Vite
cover: ../../../assets/projects/button-trick-en.png
coverAlt: 'Button Trick logo and the slogan "One button, endless tricks"; next to it a big pink button under the prompt "DON’T… …KIDDING, PRESS!"'
links:
  - label: 'App Store'
    url: 'https://apps.apple.com/tr/app/button-trick/id6840703309'
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=com.ulascanerturk.buttontrick'
featured: true
order: 3
disclaimer: 'The app’s source code is not public.'
---

## Problem

The idea of a mobile game you learn in seconds but cannot win by speed alone: using a single
button to measure whether the player really reads the prompt.

## Solution

Button Trick is a reflex and focus game played with one big button. A short prompt appears and
the player has to do the right thing at the right moment — while the prompts are written to fool
them ("DON'T… kidding, PRESS!").

- Press, don't press, hold, count, wait and let go prompts
- Word, number, colour, rhythm and memory traps; buttons that swap places or turn out to be fake
- A level path that gets trickier zone by zone, with up to three stars per level
- No account needed, plays offline
- Colour-blind patterns, reduced motion, sound and haptics settings
- Turkish and English interface

## Technologies

I build the mobile app as a single codebase with Expo, React Native and TypeScript. At its core
is a pure, deterministic TypeScript engine: it generates the levels on the device, judges each
touch against the moment the prompt appeared on screen and uses a solver to check that every
level can be beaten. For leaderboards, optional anonymous analytics and progress backup I am
building an API on Laravel and MySQL and an admin panel with React and Vite; these features are
turned off in the first release. The revenue model is in-app advertising with Google AdMob: the
first 10 levels are ad-free, and rewarded ads are optional.

## My Role

I design and develop the game design, the game engine, the mobile app, the backend, the admin
panel and the store preparation as a personal project.

## Status

Available on the App Store and Google Play.
