# DayMate PWA

A free installable web app for iPhone and Android.

## Features
- Tasks with completion and delete
- Daily progress
- Calendar event list
- Notes saved automatically on the device
- Water tracker
- Offline app shell after first visit

## Install on a phone
A PWA must be served from an HTTPS website to install. A ZIP file by itself cannot be installed as a home-screen app.

### Free hosting option
1. Create a free GitHub account and a new public repository named `daymate`.
2. Upload all files in this folder to the repository root.
3. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. When GitHub Pages gives you an HTTPS URL, open it on your phone.
5. iPhone: Safari → Share → Add to Home Screen.
6. Android: Chrome → menu → Install app / Add to Home screen.

## Notes
- Tasks, events, notes and water count use browser local storage on that device.
- This version does not sync data between devices.
- Browser notifications are permission-based; reliable background scheduled reminders vary by browser and OS. A native app build is needed for dependable scheduled local notifications.
- No ads, subscriptions, tracking or paid features are included.
