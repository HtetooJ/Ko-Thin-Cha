# Ko Thin Cha Web Publishing Checklist

## Ready Now
- The public static bundle lives in `mobile/www`.
- Lesson links are relative and work from a static HTTP server.
- Lessons 1-4 are connected through the hub.
- Progress is local-only in `localStorage` under `ko-thin-cha-course-progress`.
- Fonts and sound files are bundled locally.
- Capacitor haptics/filesystem/share are optional enhancements; the web lesson flow does not require native plugins.

## Before Public Launch
- Test `mobile/www/index.html` from an HTTPS staging URL on Android Chrome, Android WebView, and iPhone Safari if available.
- Clear browser storage and verify Lesson 1 starts highlighted, then complete all lessons sequentially.
- Confirm no certificate/camera flow uploads photos. Current behavior keeps certificate work on-device/browser only.
- Add a simple privacy page before sharing widely, especially because camera permission exists in older certificate screens.
- Decide whether to keep prototype files in the repository or publish only `mobile/www` to hosting.

## Recommended Hosting Setup
- Use GitHub as source control.
- Use GitHub Pages, Netlify, Vercel, or Cloudflare Pages to publish `mobile/www`.
- Deploy from the committed source state, not from local untracked build output.

