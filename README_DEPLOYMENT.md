# ALSKwela JHS LS5 — GitHub Pages and Offline Installation

Bank 1.0.3 updates LS5-JHS-027, LS5-JHS-090. New attempts use the approved curriculum alignment. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

**App name:** JHS ALS A&E Reviewer LS 5 - Pag-unawa sa Sarili at Lipunan
**Home Screen short label:** JHS A&E LS5 Pag-unawa
**Question bank:** 160 original items / 27 curriculum competencies / 4 fixed sets of 40.

Bank 1.1.0 adds approved Set D (LS5-JHS-121 through LS5-JHS-160). Its 40 items cover all 27 competencies with 8 illustrations. Sets A–C and saved trials are preserved. The offline installer checks Set D before activation.

## Illustrated reviewer v4.2.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Pag-unawa reviewer v4.2.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Check for updates** on the home screen to check manually. If **Reload reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

## Publish
After approval, publish to the existing `alskwela-ls5-pagunawa-reviewer-jhs` main branch. Keep the Pages root and storage keys unchanged. Run `python tools/validate_bank.py` and verify saved progress offline before publishing. Check all three sets on the [public reviewer](https://rantimbol-hue.github.io/alskwela-ls5-pagunawa-reviewer-jhs/) after deployment.

## Offline use (Android)
1. Connect to Wi-Fi or mobile data; open the hosted URL directly in Chrome.
2. Reload while online and check for **Offline files saved successfully**.
3. Use Chrome menu > Install app / Add to Home Screen, or **Create shortcut** if that is the option available.
4. Turn on airplane mode, launch via Home Screen, take several questions and view Taglish feedback.
5. Complete a trial, download PDF or choose **Print / Save as PDF** for preserving Filipino punctuation and symbols.

## Important
- App progress stays in browser storage; do not clear browser data or uninstall before exporting reports.
- Installing from a new GitHub repository lets this app coexist with other JHS and Elementary reviewers.
- Offline PWA installation depends on HTTPS and first successful cache installation.
- On some Android browsers, **Create shortcut** still works offline after the cache is ready.
- The question bank is a teacher-review draft, not official DepEd A&E 2027 exam content.
- Verify wording, correctness, option plausibility, fairness, and actual Android behavior before release.

## Local file map
- index.html (120 embedded questions, randomized/fixed 40-item trials, local progress, Taglish feedback, PDF report)
- sw.js (offline service worker)
- manifest.webmanifest (installed app metadata)
- icon-192.png, icon-512.png (Home Screen icons)
- question_bank_120.json (archived bank; foundation only)
- .nojekyll

- bank/stimulus-figures.js (offline visuals and text alternatives for practice and reports)
