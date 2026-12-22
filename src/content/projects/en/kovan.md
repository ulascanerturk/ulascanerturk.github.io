---
# kaynak: Kovan repository (github.com/ulascanerturk/kovan) README and design documents; English
# translation of ../kovan.md. Language-neutral fields (kind, status, featured, order, period) must
# match the Turkish entry. Translation approved by the lead on 2026-12-10; positioning update on
# 2026-12-13; English cover and screenshots (English UI, same demo data) on 2026-12-14; supervised
# automation paragraph on 2026-12-23.
title: 'Kovan — AI Coding Terminal for macOS'
summary: 'Run Claude Code and Codex CLI across projects, accounts, and models in Kovan, an open-source native macOS terminal.'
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
cover: ../../../assets/projects/kovan-en.png
coverAlt: 'Kovan share image: on the left the Kovan logo and the slogan "A hive for your agents.", with "macOS 14+ · Apple Silicon · Open beta" below; on the right the app window with account filter badges and the delivery-tracker and payment-gateway tab groups.'
links:
  - label: 'GitHub'
    url: 'https://github.com/ulascanerturk/kovan'
  - label: 'Download'
    url: 'https://github.com/ulascanerturk/kovan/releases/latest'
featured: true
order: 4
disclaimer: 'Kovan is not affiliated with the providers of the coding agents it supports.'
---

**Your coding agents. Your accounts. One terminal.**

## Problem

One project uses your work account. Another uses your personal account. Claude Code is running
tests while Codex is working on a fix. Ordinary terminal tabs make it easy to lose track of which
session is doing what, with which account. Kovan brings that context into the terminal itself.

## Solution

Kovan is a native macOS terminal for running Claude Code and Codex CLI across projects, accounts
and models. It keeps your sessions organized and makes their status visible, while you keep using
your own command-line tools and your own accounts.

- **Separate account profiles:** separate configuration directories for the same CLI; a coloured
  badge for every account, model and account visible on every session
- **Project-based terminal groups:** a folder-like tree of tab groups; filter by account
- **Live session status:** running, waiting for approval, done — on the tab, the group header and
  in notifications
- **Keyboard-first navigation:** ⌘K switches between terminals, accounts, models and open files
- **Side-by-side sessions:** split the terminal into panes; see a terminal next to the editor or
  the Changes pane with the git diff of the working directory
- **Context when you need it:** session details, a file explorer (over ssh too), Markdown preview
  and a separate side assistant with its own account and model

Local model profiles with Ollama or LM Studio are supported as an experiment. Scripts and agents
inside a terminal can open a new tab or pane and send a notification with the `kovan` command.

**Supervised automation (experimental).** Give the side assistant an instruction and turn on
autopilot: it watches your agents, types the next prompt and approves only what the tab group's
rules allow; the rest waits for you. It is off by default and approves nothing until you choose a
rule set. You can pause it for one group or stop it all at once. While it is on, the text in your
terminals goes to the provider of the account you chose for the assistant.

![Kovan main window: on the left the account filter badges and project tab groups; in the middle a rate-limiting fix in a Claude Code session and an approval card waiting for git push; on the right the model, account, context window and the automatically detected purpose.](../../../assets/projects/kovan-app-screen.png)

![Two panes side by side in Kovan: on the left an agent session writing a migration guide, on the right the Markdown preview of the same file; the right panel shows the project's file explorer.](../../../assets/projects/kovan-split-view.png)

## Install

Requires macOS 14 and Apple Silicon; install Claude Code or Codex CLI separately. With Homebrew:
`brew install --cask ulascanerturk/kovan/kovan`. Or download the signed and notarized DMG of the
latest release from GitHub Releases.

## Privacy and control

Kovan does not operate its own model service. It runs your installed agent CLIs and uses their
events to show session state. Account secrets are stored in the macOS Keychain. Hook changes
require your approval, and Kovan documents how to remove them. Your chosen agent provider may
process prompts and context under its own policies.

## Technologies

I build Kovan with Swift 6: SwiftUI and AppKit for the interface, SwiftTerm as the terminal engine,
SQLite (GRDB) for persistence and Sparkle for updates. It is distributed signed with Developer ID
and notarized by Apple; the source code is on GitHub under the Apache 2.0 licence.

## My Role

I design and develop the product as a personal project.

## Status

Pre-1.0 open beta; requires macOS 14 and Apple Silicon. Releases can be downloaded from GitHub
Releases and with Homebrew; the app updates itself with Sparkle.
