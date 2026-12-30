# Help: The Streamic PC Care

Version 2.3.0 · Updated 29 December 2026. PC Care was previously called FlowDeck.

## Get PC Care

PC Care is coming to the Microsoft Store as a paid app with a 7-day free trial. All features work during the trial. When it ends, Windows asks you to buy PC Care before it opens again. You are not charged automatically. It is a one-time purchase, not a subscription.

It needs 64-bit Windows 10 (version 2004 or later) or Windows 11. It runs as a normal user, without administrator rights. On first start you read and accept the Licence Agreement.

## The pages

- **Home**: one sentence on how your PC is doing, summary tiles, up to three suggestions and live readings.
- **Security**: Windows protection, what changed, alerts and the privacy lock.
- **Check**: the security check, Windows services and live health readings. Read-only.
- **What went wrong**: crashes, blue screens, drive warnings and failures that Windows recorded, grouped and explained. Read-only.
- **Updates**: newer versions of your installed apps. Choose, preview, then update.
- **Space**: **Find unwanted files** clears temporary files and caches. Below it, your own folders ranked by size.
- **To review**: your own files that you chose to remove, waiting for your decision.
- **Protect**: make a System Restore point, save or reopen a workspace, see History with undo, and **Clear history**.
- **My PC**: model, hardware, drives, battery and installed apps, a PDF report, and your other PCs.
- **Ask**: type what you want and Ask opens the right page or preview. It matches words; it is not a chatbot.

## How changes work

Every change starts as a preview: what will change and whether it can be undone. The approval works once, for that exact preview, for 30 minutes. Higher-risk changes also show a Windows confirmation box.

When you remove files, PC Care refuses Windows, Program Files, ProgramData, app data, user profile folders themselves, OneDrive, network drives, links and junctions. Files that are in use, or changed after the preview, are skipped and listed.

## Cleaning up

**Temporary files and caches** go to the Recycle Bin after a preview: temporary files and error reports older than 3 days, old graphics cache, and browser caches. Close your browser first to include its cache. Logins, history and bookmarks are not touched. You get the space back when you empty the Recycle Bin.

**Old Windows Update files** can only be removed by Windows. Space has a button that opens Windows' own clean-up, which deletes them permanently.

**Your own files** never go straight to the Recycle Bin. They move to a folder called **PC Care - To be reviewed** in your user folder, or on the same drive as the file. PC Care puts a shortcut on your desktop and reminds you when it starts. On the **To review** page, choose **Put back** or **Move to Recycle Bin**. PC Care never empties the folder by itself.

## Undo

- **Moved to the review folder**: To review > **Put back**, or Protect > History > Undo. If a new file has the old name, both are kept.

- **Moved to the Recycle Bin**: Protect > History > Undo opens the Recycle Bin. Select the items and choose **Restore**.
- **Restore point**: Undo opens Windows System Restore. A restore point covers Windows settings, drivers and programs, **not your personal files**.
- **App updates cannot be undone from PC Care.** Save your work first.

Keep your own backups of important files.

## Security

The **Security** page shows whether Windows' protections are on: virus protection, tamper protection, ransomware protection, firewall, unsafe app warnings, admin prompts, Secure Boot, TPM, drive encryption, memory integrity and Remote Desktop. "Unable to verify" means Windows did not answer. **Open in Windows** takes you to the setting. When you turn it on, PC Care updates by itself, usually within seconds. Some settings need a restart first.

**What changed** compares your PC with the last check: startup apps, services, scheduled tasks, trusted certificates, Defender exclusions, network settings, browser extensions and publishers. Each alert says what was seen, what cannot be known and what to do. The first check learns what is normal. Choose **I expected this** if you made the change.

**Scan with Defender** runs Microsoft Defender's quick scan. PC Care never deletes or quarantines anything itself.

**Second opinion scan** compares files with 2,500 public rules written by security researchers. Choose **Scan Downloads**, a folder or a file. It runs only when you ask, sends nothing, and can take several minutes for a large folder; you can stop it. A match means "worth a second look", not "virus": safe files sometimes match. Choose **Check with Defender** to have Microsoft Defender scan that file, or **This is fine** if you know it. PC Care remembers your answer until the file changes. It skips photos, music and video in folders, files over 64 MB, online-only files and the contents of zip files.

**Keep watching in the background** checks every 30 minutes and starts PC Care with Windows. It is off until you turn it on. When it is on, closing the window leaves PC Care by the clock; right-click its icon to quit.

**Email alerts** go from your own Gmail, Yahoo or iCloud address to yourself. Your normal password will not work: choose **Get an app password** in PC Care, follow the steps, and paste the 16 letters. For Gmail, 2-Step Verification must be on first. The email says only that there is an alert. Outlook.com is not supported.

**Privacy lock** lists every connection PC Care started. Its window can reach only the two public security lists.

PC Care works alongside your antivirus and does not replace it. No app can stop or see every attack.

## Security and updates check

Once a day PC Care downloads two public lists: CISA's catalogue of security holes used in real attacks, and endoflife.date's support dates. It compares them with your apps on your PC. Untick **Daily check** to stop the downloads.

- **Attention**: the software no longer gets security fixes. Update it, or uninstall it if you do not use it.
- **Watch**: a hole in this app has been used in attacks somewhere, or a newer release exists. It does not mean your PC was attacked. Make sure the app is up to date.
- **Windows 10**: security updates continue to 12 October 2027 only on PCs enrolled in Extended Security Updates. Check Settings > Windows Update.

PC Care is not antivirus. Keep Windows Security turned on.

## What went wrong

Choose today, 7 days or 30 days, then **Explain**. You see what usually causes the problem, what you can try, and other problems from around the same time. The explanations come from a built-in guide. They are general information, not a diagnosis.

**No AI.** PC Care no longer connects to any AI service, and nothing on this page is sent anywhere.

## Updating apps

PC Care uses Microsoft's Windows Package Manager, which is part of current Windows. It only updates apps you already have and have ticked. Each update comes from that app's maker, under the maker's terms. An app may close, and Windows may ask for permission. If the page says updates are not available, install **App Installer** from the Microsoft Store. On a work PC, ask your IT team first.

## PC report

Choose whether to include the serial number and the list of apps, then **Save PDF report**. The file is saved only where you choose. Check it before you share it.

## Your other PCs

1. Install PC Care on each PC.
2. On each one, open **My PC** and choose the same shared folder, for example in OneDrive or on a network drive.
3. Give the PC a name and press **Add this PC**. Press **Update this PC** when you want a fresh summary.

You can see up to 10 PCs. A summary holds the name, Windows version, free space and titles of findings, which can include app names. Anyone who can open the folder can read it. PC Care cannot control another PC. Press **Remove this PC** before you uninstall.

## Privacy in one paragraph

No account, ads, analytics, telemetry or crash uploads. We never receive your files, app list or history. PC Care connects for the daily security lists, when you open Updates or install an update, when it sends an email alert you turned on, and when you click a link. Full details: [Privacy Policy](flowdeck-privacy-policy.html).

## Common questions

**I used the free beta. What now?** Your copy keeps working under the terms you accepted with it. It will not get the new features. If you are on the founders list, the founders' price still stands; email us once PC Care is in the Store.

**How do refunds work?** Microsoft takes payment and handles Store refunds. Your legal rights as a consumer also apply.

**Is there support?** You can report a fault to feedback@thestreamic.in. We aim to reply within 10 working days. There is no phone, live or remote support.

**Will it make my PC faster?** It does not promise that. It shows what uses your space and resources, and lets you decide.

**How do I remove PC Care?** Uninstall it in Settings > Apps. For the Store edition, Windows also removes its history and settings. Files in the review folder stay, with a note of where they came from, so check that folder first. PDF reports and shared summaries stay until you delete them.

## Report a security problem

Email feedback@thestreamic.in with the subject "PC Care security". Please do not publish details until a fix is available or 90 days have passed.
