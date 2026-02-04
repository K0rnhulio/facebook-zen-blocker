# How to Sign & Permanently Install

To make the extension stick around after restarting the browser, you need to sign it through Mozilla Add-ons (AMO).

## Steps

1.  **Zip the files**:
    - Select all files in this folder (`manifest.json`, `background.js`, `content.js`, `styles.css`, `timer.js`).
    - Right-click -> "Compress to ZIP file".
    - Name it `facebook-zen-blocker.zip`.

2.  **Create a Mozilla Account**:
    - Go to [Mozilla Add-on Developer Hub](https://addons.mozilla.org/en-US/developers/).
    - Log in or Sign up.

3.  **Upload for Signing**:
    - Click **"Submit a New Add-on"**.
    - Choose **"On your own"** (This means you are hosting the file yourself, not publishing it to the public store).
        - *Note: You can also choose "On this site" (Public) if you want to share it, but "On your own" is faster for personal use.*
    - Upload your `facebook-zen-blocker.zip`.

4.  **Wait for Review** (Usually Automatic):
    - Automated checks will run. If it passes (it should), you will get a `.xpi` file to download.

5.  **Install Permanently**:
    - Download the signed `.xpi` file.
    - Drag and drop this file into any Zen/Firefox window.
    - Click "Add" when prompted.

Now it is permanently installed!
