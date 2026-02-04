# Facebook Zen Blocker 🧘‍♂️🚫

**Reclaim your time from the algorithm.**

Facebook Zen Blocker is a strict digital wellbeing extension for Firefox (and Zen Browser) designed to prevent doomscrolling and limit social media usage to healthy intervals.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0-green.svg)

## ✨ Features

- **🕒 Strict Time Window**: Facebook is ONLY accessible between **14:00 (2:00 PM)** and **21:00 (9:00 PM)**. Outside these hours, the site is completely blocked.
- **⏳ Usage Limits**: Each session is limited to **3 minutes** of active usage.
- **🧊 3-Hour Cooldown**: Once your 3 minutes are up, you are locked out for **3 full hours**.
- **📜 No Doomscrolling**: Scrolling is **physically disabled** on Facebook. You can check notifications and messages, but you cannot endlessly scroll the feed.
- **⏱️ Visual Timer**: A subtle on-screen timer shows exactly how much time you have left.

## 🚀 Installation

### Option 1: Temporary (For Development/Testing)
1. Open Firefox/Zen Browser.
2. Navigate to `about:debugging`.
3. Click **"This Firefox"** (or "This Zen") in the sidebar.
4. Click **"Load Temporary Add-on..."**.
5. Select the `manifest.json` file from this repository.
   * *Note: This installation will be removed when you close the browser.*

### Option 2: Permanent Installation (Signed)
To install permanently, you need a signed `.xpi` file.
1. Download the sources from **[K0rnhulio/facebook-zen-blocker](https://github.com/K0rnhulio/facebook-zen-blocker)**.
2. Zip the contents of the folder.
3. Upload the zip to the [Firefox Add-on Developer Hub](https://addons.mozilla.org/en-US/developers/) under "On your own" distribution.
3. Download the resulting `.xpi` file.
4. Drag and drop the `.xpi` file into your browser to install.

## 🛠 Configuration

Currently, the limits are hardcoded for maximum strictness:
- **Daily Window**: 14:00 - 21:00
- **Session Duration**: 3 minutes
- **Cooldown**: 3 hours

To change these, edit `background.js` and reload the extension:
```javascript
const MAX_USAGE_SECONDS = 3 * 60; // Duration in seconds
const COOLDOWN_MS = 3 * 60 * 60 * 1000; // Cooldown in milliseconds
const START_HOUR = 14; // Start hour (24h format)
const END_HOUR = 21; // End hour (24h format)
```

## 🔒 Privacy

This extension works entirely locally on your machine.
- No data is sent to the cloud.
- No history is tracked external to the extension.
- "Active" time is ensuring the tab is currently focused.

## 📄 License

This project is licensed under the MIT License - feel free to fork and modify it for your own productivity needs.
