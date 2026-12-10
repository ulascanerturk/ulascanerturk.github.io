---
# Source: English translation of ../../button-trick/privacy.md (same sources, checked against the
# button-trick app code on 2026-11-29). Lead approval: 2026-11-29 (ADR-014 second addendum).
# 2026-12-11 update: English of the Turkish page's analytics release update (button-trick-vault
# store/store-privacy-policy-analytics.md; server region Azure West Europe, lead 2026-12-11).
# If this page changes, update the App Privacy and Data safety answers as well.
title: 'Privacy Policy — Button Trick'
description: 'Button Trick privacy policy: no account, progress stays on your device; ads, consent, updates, optional anonymous usage data and your rights.'
updated: '2026-12-11'
---

This policy explains how the **Button Trick** app for iOS, iPadOS and Android ("the app") handles
your information. The app is developed and published by **Ulaşcan Ertürk** ("we"); Ulaşcan
Ertürk is the controller of the personal data covered by this policy.

## Summary

- Button Trick has no accounts or sign-up; we never ask for your name, e-mail address or phone
  number.
- Your game progress and settings are stored only on your device. Each time it starts, the app
  sends a request without any identifier to our server to fetch game settings.
- **Anonymous usage data** is off by default. Only if you turn it on in Settings are level and ad
  events sent to our server, without your name or device details; turning it off deletes this data
  on our server.
- Ads are served by **Google AdMob**. Personalized ads are only requested if you allow them in
  Google's consent form; you can change your choice at any time.
- The app connects to **Expo**'s update service to check for updates.
- We do not sell your personal data.

Fetching game settings from our server and the optional anonymous usage data are part of the app's
versions after 1.0.1; version 1.0.1 and earlier do not connect to our server.

Although the app does not ask for personal data that identifies you, the Google and Expo software
described below processes device and advertising data. That is why we do not say "no data is
processed".

## Information stored on your device

The following stays only on your device, in the app's own storage, and never leaves it:

- **Progress:** the levels you have unlocked and the stars you have earned.
- **Settings:** sound, haptics, colour-blind patterns, reduced motion and language.
- **Play and ad history counters:** levels cleared in a row without a slip, and how many ads
  were offered to you and watched, with their times.

The app may adjust the difficulty of levels and the timing of ad offers on your device based on
this play and ad history. This adjustment does not use your device model, your country, your
advertising ID or your settings; the record does not leave your device and is not shared with
anyone.

This information is deleted when you uninstall the app.

## Ads (Google AdMob)

Ads are served by Google's advertising service, **Google AdMob**. The first 10 levels show no
ads; after that, ads are shown between some levels. When you slip, you can choose to watch a
rewarded ad to continue where you left off; this is entirely optional. No ad is shown while a
prompt is on the screen.

To show and measure ads and to prevent abuse, Google may process: your IP address and the
approximate location derived from it; the advertising ID (IDFA on iOS — only if you allow it; the
advertising ID on Android) and app-specific device identifiers; interactions such as app launches,
taps and video views; the ads shown; and diagnostics such as crash logs and performance data.
This data is sent directly to Google over an encrypted connection by Google's software inside the
app and is subject to [Google's Privacy Policy](https://policies.google.com/privacy); for details see
[How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites).

- **Consent:** when you first open the app, it asks for your permission for personalized ads
  through Google's consent form. If you have not answered the form or have not given permission,
  only non-personalized ads are requested. For non-personalized ads, too, Google may process the
  technical data above to show and measure ads and to prevent abuse.
- **Changing your consent:** **Settings → Privacy options** reopens the consent form, and you can
  change your choice at any time. Your consent choice is stored on your device by Google's consent
  software.
- **iOS:** after the consent form, Apple's App Tracking Transparency (ATT) permission is
  requested. If you decline, your advertising ID is not used. You can change this permission under
  **iOS Settings → Privacy & Security → Tracking**.
- **Android:** you can reset or delete your advertising ID under **Android Settings → Privacy →
  Ads** (menu names vary by device).
- Ads are limited to content suitable for ages 13 and up; sensitive categories such as gambling and
  dating are blocked.

## App updates (Expo)

The app connects to Expo's update service to check whether a compatible update is available and
to download it. This request sends your IP address, the device platform, the app's runtime
version, the update channel and an identifier generated at random for each installation. This
identifier is not linked to your name, your advertising ID or any other account. The data is
subject to [Expo's Privacy Policy](https://expo.dev/privacy).

## Game settings (our server)

Each time it starts, the app connects to our server (`api.button-trick.insapption.com`) to fetch
game settings such as timing tolerances and ad intervals. The request carries only the device
platform (iOS / Android) and the app version — no identity, identifier or game data. For operation
and security the server may keep your IP address in short-lived access logs. Without internet the
game keeps working with the saved settings.

## Anonymous usage data (optional)

To improve the game's difficulty and ad frequency we measure in-game events in aggregate — **only
if you allow it**. This feature is **off by default**; turn it on or off in **Settings → Anonymous
usage data**.

- **What is sent:** starting a level, failing in a level and clearing a level (level number,
  attempt count, stars earned, the position of the prompt you failed, the prompt's type and the
  reason); a rewarded-ad offer, an ad being shown and a completed rewarded ad (the ad placement and
  level number); the time of the event, the app and level versions, and a random session ID created
  anew each time the app starts.
- **How it is linked:** events are sent with an install key generated at random for your device
  when you first turn the feature on. The key is kept in your device's secure storage; our server
  stores only a hash of it, the device platform and the app version — never the key itself. The
  key is not linked to your name, e-mail address, advertising ID or any other account.
- **What is not sent:** your name, contact details, advertising ID, device model, location or any
  text you type. Your IP address is not written to the event records.
- **Who sees it:** only Button Trick's administrators, and only as aggregate reports (for example,
  the share of players who clear a level). Rows based on fewer than 10 installs are left out of the
  reports; no screen shows the details of a single player.
- **Without internet:** events wait on your device (up to 500) and are sent when a connection is
  back.
- **When you turn it off:** waiting events are deleted from your device at once and our server is
  asked to delete all data of this install (see [Data deletion](#data-deletion) below).

## Permissions and device features

- Button Trick does not ask for access to the microphone, camera, location, contacts or photos.
- **Vibration:** used for haptic feedback; it can be turned off in Settings.
- **Internet:** used for ads, the consent form, the update check, fetching game settings and (if
  you turned it on) anonymous usage data. The game itself plays offline.
- **Tracking permission (iOS only):** see the Ads section above.
- The **Privacy policy**, **Terms of use**, **Support** and **Website** links in the app open this
  website in your device's browser.

## Purposes and legal bases

Under Türkiye's Personal Data Protection Law No. 6698 (KVKK) and the EU General Data Protection
Regulation (GDPR), data is processed for the following purposes and on the following legal bases:

- **Running the game** (progress, settings and play history on the device): necessary to provide
  the app to you. This data does not leave your device.
- **Personalized ads:** your consent. You can withdraw it at any time in Settings; this does not
  affect processing before the withdrawal.
- **Non-personalized ads and ad measurement:** our legitimate interest (offering the app free of
  charge).
- **Update check:** our legitimate interest (providing an up-to-date, working version of the app).
- **Fetching game settings:** our legitimate interest (offering the game with fair, up-to-date
  settings).
- **Anonymous usage data:** your explicit consent — the feature does nothing until you turn it on;
  you can withdraw consent at any time by turning it off in Settings.

## Retention

- **Data on your device:** stays on your device until you uninstall the app.
- **Anonymous usage data (if you turned it on):** events are kept on our server for at most 90 days
  and then deleted automatically. Daily aggregate counts derived from them (e.g. the number of
  installs that cleared a level on a day) contain no install key and may be kept indefinitely. The
  install record (the hash of the key, platform, app version) stays until you turn the feature off.
- **Server access logs:** may contain your IP address; kept only briefly, for operation and
  security.
- **Google and Expo:** their own retention periods apply to the data these services process.

## Sharing and transfers abroad

We do not sell your personal data and we do not share it with anyone ourselves. Data is only
processed by:

- **Google (AdMob and consent software):** the data described in the Ads section above.
- **Expo:** the data described in the App updates section above.
- **Microsoft (Azure):** the hosting provider of our server; it hosts the game-settings requests and
  (if you turned it on) the anonymous usage data on our behalf, on a server in Azure's West Europe
  (Netherlands) region.
- **Apple and Google:** they distribute the app through the App Store and Google Play; data these
  stores collect (e.g. download and crash statistics) is subject to their policies.
- **Competent authorities:** only when a legal obligation requires it.

The servers of these service providers may be located outside Türkiye. Transfers abroad rely on the
safeguards provided by KVKK and the GDPR and, where required, on your explicit consent.

## Data deletion

- **Data on your device:** uninstalling the app deletes your progress, settings and play history
  counters.
- **Advertising data:** you can reset or delete your advertising ID as described above, and
  withdraw permission for personalized ads under **Settings → Privacy options**. For your data at
  Google, you can use Google's own tools.
- **Anonymous usage data:** turning off **Settings → Anonymous usage data** deletes the waiting
  events on your device and asks our server to delete this install's events and install record;
  without internet at that moment the request is sent again the next time the app starts. The
  install key is deleted from your device too. As we cannot tell who you are without the install
  key, the easiest way to delete this data is in the app; you can also write to us by e-mail.
- **By e-mail:** for questions, write to the address in the **Contact** section below.

Button Trick has no accounts. Our server holds records of this install only if you turned anonymous
usage data on, and they are deleted as described above. The only information not deleted is
aggregate counts that contain no install key.

## Your rights

Under Article 11 of KVKK and the GDPR, you have the right to learn whether your data is processed,
to request information, rectification and erasure, to object to processing, to withdraw consent
and (where applicable) to data portability. Send your requests to the address in the **Contact**
section below; we reply within 30 days at the latest. You can also lodge a complaint with the
Turkish Personal Data Protection Board or the data protection authority in your country.

## Children

Button Trick is designed for ages 13 and up; it is not directed at children under 13 and does not
knowingly collect data from them. If you believe a child under 13 has shared data, please write to
us.

## Security

The app's connections to the ad and update services and to our server are encrypted with HTTPS.
The install key is kept in the device's secure storage; our server stores only its hash. The data
on the device contains no personal information. No storage or transmission method is perfect; if you
notice a security issue, write to the address in the **Contact** section below.

## This website

This page is published on our personal website, hosted on GitHub Pages. The site uses no cookies,
analytics or tracking; only your light / dark theme choice is remembered in your browser's local
storage and never sent anywhere. GitHub may process technical data such as your IP address to
serve the site; see the
[GitHub General Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Changes to this policy

If the way the app handles information changes — for example before online features such as
leaderboards or progress backup are turned on — we update this page and its effective date first.
