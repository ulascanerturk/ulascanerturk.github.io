---
# kaynak: Kovan repository (github.com/ulascanerturk/kovan) README and design documents; English
# translation of ../kovan.md. Language-neutral fields (kind, status, featured, order, period) must
# match the Turkish entry. Translation approved by the lead on 2026-12-10.
title: 'Kovan — A Terminal for AI Coding Agents'
summary: 'A native macOS terminal for running several AI coding agents side by side with different accounts and models; open source.'
kind: open-source
status: active
role: 'Design and development (personal project)'
period:
  start: 2026
tech:
  - Swift
  - SwiftUI
  - AppKit
  - SwiftTerm
  - SQLite (GRDB)
  - Sparkle
cover: ../../../assets/projects/kovan.png
coverAlt: 'Kovan app icon: a honey-coloured hexagon with a terminal prompt among dark honeycomb cells, with small pink, green and purple hexagons around it.'
links:
  - label: 'GitHub'
    url: 'https://github.com/ulascanerturk/kovan'
  - label: 'Download'
    url: 'https://github.com/ulascanerturk/kovan/releases'
featured: true
order: 4
---

## Problem

When you run coding agents such as Claude Code and Codex CLI with several accounts and models at
once, it gets hard to follow which agent works in which terminal, with which account, and which
one is waiting for your approval.

## Solution

Kovan is a native macOS terminal that runs the agents' own command-line tools.

- Terminals live in a folder-like tree of tab groups
- Every session always shows its provider, model and account
- Status (running, waiting for approval, done) on the tab, the group header and in notifications
- The session's purpose is detected automatically and shown as the tab icon
- ⌘K switches between terminals, models and accounts
- Account profiles keep the agents' settings apart
- A side panel with session details and a file explorer of the terminal's folder (over ssh too)

Kovan never calls a model itself; it reads the state from the agents' official hooks.

## Technologies

I build Kovan with Swift 6: SwiftUI and AppKit for the interface, SwiftTerm as the terminal engine,
SQLite (GRDB) for persistence and Sparkle for updates. It is distributed signed with Developer ID
and notarized by Apple; the source code is on GitHub under the Apache 2.0 licence.

## My Role

I design and develop the product as a personal project.

## Status

Pre-1.0 open beta; requires macOS 14 and Apple Silicon. Releases can be downloaded from GitHub
Releases.
