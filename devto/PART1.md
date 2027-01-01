---
title: "Show DEV: AstraForx — A Cybernetic Chromium Browser With 1-Click Game Boost (Unlocked FPS + No VSync)"
published: false
description: "Why I built an obsidian-dark Chromium browser with a 1-click --disable-frame-rate-limit --disable-gpu-vsync toggle, auto-relaunch tab restoration, and an offline synth runner."
tags: showdev, discuss, electron, opensource
series: AstraForx
cover_image: https://raw.githubusercontent.com/QuantumTechCoder/AstraForxBrowser/main/devto/assets/cover.jpg
---

Most browsers force you to edit desktop shortcuts or launch from a terminal with `--disable-frame-rate-limit --disable-gpu-vsync` just to uncap frame rates and turn off GPU VSync for browser games, WebGL benchmarks, or high-refresh-rate monitors.

I wanted that to be a single click directly inside the address bar — without losing open tabs.

So I built **AstraForx**, an open-source desktop web browser powered by Chromium and Electron (`WebContentsView`), wrapped in a minimal obsidian-dark terminal UI.

![AstraForx New Tab Workstation](https://raw.githubusercontent.com/QuantumTechCoder/AstraForxBrowser/main/devto/assets/01-newtab.png)

---

## Why 1-Click Game Boost?

Toggling a "hardware acceleration" checkbox in browser settings does not uncap your frame rate. To actually remove the compositor FPS cap and GPU VSync in Chromium, the browser process has to be started with two specific command-line switches before Chromium initializes:

- `--disable-frame-rate-limit`
- `--disable-gpu-vsync`

In **AstraForx**, clicking **`⚡ BOOST`** in the address bar:

1. Saves the toggle state (`gameBoost`) to your user settings.
2. Compares it against the **actual live Chromium switches** (`app.commandLine.hasSwitch('disable-frame-rate-limit') && app.commandLine.hasSwitch('disable-gpu-vsync')`) to check if a relaunch is needed.
3. Expands a non-intrusive countdown bar below the toolbar (**Relaunching in 5s...**) with **RELAUNCH NOW** and **CANCEL** buttons, dynamically shifting the `WebContentsView` bounds so nothing gets clipped.
4. Snapshots every open tab (URL, pinned state, muted state, and active tab index) to `relaunch_session.json`.
5. Relaunches the browser with the new Chromium switches applied before `app.whenReady()` and restores your exact tab session.

![Game Boost 5-Second Auto-Relaunch Countdown](https://raw.githubusercontent.com/QuantumTechCoder/AstraForxBrowser/main/devto/assets/02-game-boost-relaunch.png)

Once relaunched, the address bar badge switches to a glowing green **`⚡ BOOST:ON`** confirming that both switches are active in the running Chromium instance:

![Game Boost Active in Running Chromium Instance](https://raw.githubusercontent.com/QuantumTechCoder/AstraForxBrowser/main/devto/assets/03-game-boost-active.png)

---

## Under the Hood: A Few Real Gotchas Solved

### 1. Applying Switches Before `app.whenReady()`
Chromium locks GPU and compositor flags early in startup. Reading `settings.json` synchronously right after setting `userData` allows AstraForx to call `app.commandLine.appendSwitch` before `app.whenReady()`:

```js
if (settings.gameBoost) {
  app.commandLine.appendSwitch('disable-frame-rate-limit');
  app.commandLine.appendSwitch('disable-gpu-vsync');
}
```

### 2. Keeping Terminal Logs Attached Across Relaunches
In Electron dev builds, calling `app.relaunch()` followed by `app.exit(0)` spawns a detached child process and immediately drops the parent terminal back to the prompt. When running unpacked/dev builds (`!app.isPackaged`), AstraForx instead destroys its windows as a lightweight `stdio: 'inherit'` supervisor, spawns the new instance, and exits cleanly with the child's exit code once you close the browser.

### 3. Clean `astra://` Internal Routing & Offline Void Runner
Internal pages (`astra://settings`, `astra://history`, `astra://bookmarks`, `astra://downloads`, and `astra://game`) map cleanly to local views while keeping the omnibox displaying `astra://...` instead of raw `file:///` paths. When you lose internet — or visit `astra://game` — **Astra // Void Runner** launches with procedural 8-bit Web Audio API sound effects and zero external audio assets.

### 4. Isolated Multi-Window Incognito (`Ctrl + Shift + N`)
Incognito spawns an independent `BrowserWindow` bound to an ephemeral in-memory partition (`incognito-<timestamp>`), with its own window lifecycle controls and an ultraviolet HUD shift so you never confuse private and normal sessions.

---

## Try AstraForx (`v1.0.0` — Windows x64)

You can grab the pinned `v1.0.0` Windows AMD64 release directly using the GitHub CLI without cloning the repository:

```bash
gh release download v1.0.0 -R QuantumTechCoder/AstraForxBrowser -p "AstraForx-1.0.0-win.zip"
```

Or download `AstraForx-1.0.0-win.zip` directly from the [v1.0.0 GitHub Release](https://github.com/QuantumTechCoder/AstraForxBrowser/releases/tag/v1.0.0).

Source & issues: [QuantumTechCoder/AstraForxBrowser](https://github.com/QuantumTechCoder/AstraForxBrowser) (Apache-2.0).

---

## What Should We Build Next?

If you run high-refresh-rate displays (144Hz / 240Hz+) or build browser games, what other Chromium flags or power-user controls would you want exposed as a 1-click toggle in the address bar? Drop your ideas below!
