# Help: The Streamic PC Care

Version 2.5.4 · Updated 1 January 2027. PC Care was previously called FlowDeck.

## Get PC Care

PC Care is a paid Microsoft Store app with a 7-day free trial. See pccare.thestreamic.in for when you can get it. All features work during the trial. When it ends, Windows asks you to buy PC Care before it opens again. You are not charged automatically. It is a one-time purchase, not a subscription.

It needs 64-bit Windows 10 (version 2004 or later) or Windows 11. It runs as a normal user, without administrator rights. On first start you read and accept the Licence Agreement.

## The pages

- **Home**: one sentence on how your PC is doing, summary tiles, up to three suggestions and live readings.
- **Security**: incidents, trackers in your apps, camera and microphone use, scans, settings check, alerts, updates and the privacy lock.
- **Check**: the security check, Windows services and live health readings. Read-only. Click a card that needs something, and PC Care opens the right page or Windows setting.
- **What went wrong**: crashes, blue screens, drive warnings and failures that Windows recorded, grouped and explained. Read-only.
- **Updates**: newer versions of your installed apps. Choose, preview, then update.
- **Space**: **Find unwanted files** clears temporary files and caches. Below it, your own folders ranked by size; they show at once and the sizes fill in. You can also look at a whole drive; Windows and installed programs cannot be moved.
- **To review**: your own files that you chose to remove, waiting for your decision.
- **Protect**: make a System Restore point, save or reopen a workspace, see History with undo, and **Clear history**.
- **My PC**: model, hardware, drives, battery and installed apps, a PDF report, and your other PCs.
- **Ask**: type what you want and Ask opens the right page or preview. It matches words; it is not a chatbot.

## How changes work

Every change starts as a preview: what will change and whether it can be undone. The approval works once, for that exact preview, for 30 minutes. Higher-risk changes also show a Windows confirmation box.

When you remove files, PC Care refuses Windows, Program Files, ProgramData, app data, user profile folders themselves, OneDrive, network drives, links and junctions. Files that are in use, or changed after the preview, are skipped and listed.

## Cleaning up

**Temporary files and caches** go to the Recycle Bin after a preview: temporary files and error reports older than 3 days, old graphics cache, and browser caches. Close your browser first to include its cache. Logins, history and bookmarks are not touched. They arrive there together in one folder, **PC Care clean-up** with the date, with a list of where each file came from. You see the progress and can press **Stop**. You get the space back when you empty the Recycle Bin.

**Old Windows Update files** can only be removed by Windows. Space has a button that opens Windows' own clean-up, which deletes them permanently.

**Your own files** never go straight to the Recycle Bin. They move to a folder called **PC Care - To be reviewed** in your user folder, or on the same drive as the file. PC Care puts a shortcut on your desktop and reminds you when it starts. On the **To review** page, choose **Put back** or **Move to Recycle Bin**. PC Care never empties the folder by itself.

## Undo

- **Moved to the review folder**: To review > **Put back**, or Protect > History > Undo. If a new file has the old name, both are kept.

- **Moved to the Recycle Bin**: Protect > History > Undo opens the Recycle Bin. Select the items and choose **Restore**. Caches come back as the one clean-up folder, in your Temp folder; you normally never need them.
- **Restore point**: Undo opens Windows System Restore. A restore point covers Windows settings, drivers and programs, **not your personal files**.
- **App updates cannot be undone from PC Care.** Save your work first.

Keep your own backups of important files.

## Security

The Security page has seven tabs. **PC Care Security** is the same part as a small separate app. Use one or the other, so you do not get every alert twice.

### Overview: incidents

Every minute (every 3 minutes on battery) PC Care reads records that Windows keeps and looks for:

- threats that Microsoft Defender found, removed or could not remove
- virus protection being turned off
- new background services that look like an attack
- Windows records being wiped
- someone connecting with Remote Desktop
- hidden recording, or your camera or microphone starting while the PC is locked

Every 6 hours it also looks for a new administrator or account, and for security settings that became weaker. Two different serious signs within 30 minutes become a critical incident.

Each incident shows what was seen, what to do, what to check first, and when it can be harmless. Choose **I dealt with it**, **I expected this** or **I will look later**. "I expected this" stops alerts for the same event, except for the most serious kinds. **Save report** makes a PDF.

For incidents, PC Care only reports. It does not block or remove anything. If you did not expect a critical incident, take the PC off the internet first, then follow the steps.

**What changed** and **Windows protection** work as before: they compare your PC with the last check and show which protections are on. **Open in Windows** takes you to the setting.

### Trackers

Shows which apps on your PC send information to known trackers, or contain parts you may not expect. When an app does this for the first time, a message appears by the clock. **The app keeps working. Nothing is blocked until you press Stop.**

PC Care looks at four things:

- **Connections**: every 20 seconds (every minute on battery) it checks which apps are connected to a known tracker. It sees the address, never what is sent.
- **Inside your apps**: once a day it looks for tracker names in the program files of installed apps, AI desktop apps included. Finding one does not prove that it is switched on.
- **Browser links**: programs that registered themselves with Chrome, Edge, Brave or Firefox, so an extension can talk to them. Password managers do this too.
- **Known hidden checks**: device checks inside apps that have been made public, such as "Umber Finch" in Claude Desktop versions from December 2026.

Open an entry for the details: the address, the program, what is not known, and the steps. **Stop** blocks that tracker's addresses for every app on this PC, or puts that browser link on the browser's block list. Windows asks for permission each time. **Allow again** undoes it. If you press **This is fine**, PC Care stops mentioning it.

Some apps may not work fully after Stop. If something breaks, press **Allow again**. Do this before you uninstall PC Care too, because blocks you made stay in Windows. After a browser link is blocked, the browser can say "managed by your organisation". That is normal.

Limits: PC Care knows over 30 common trackers, not all of them. It can miss new or encrypted ones, very short connections, and trackers that run through the app maker's own website. When services share an address it can name the wrong one. It does not check web browsers, because websites have trackers of their own. A tracker is often lawful and described in the app's privacy policy.

### Camera and mic

A list of programs that used your camera, microphone or screen, from Windows' own record. PC Care never opens them. **In use, no window** means the program shows no window now. Call apps that hide by the clock look like this too.

Limits: keyboard loggers, some older screen recorders and programs with deep access to Windows do not appear. A browser appears as one program, not per website.

### Scan

**Scan with Defender** runs Microsoft Defender's quick scan. The **second opinion scan** compares files you choose with public rules written by security researchers. A match means "worth a second look", not "virus". It sends nothing, and skips photos, music and video in folders, files over 64 MB, online-only files and the contents of zip files.

### Settings check

Network, encryption, sign-in and account settings, read-only. "Unable to verify" means Windows did not answer. This is not a certificate or a compliance test.

### Alerts

- **Keep watching in the background** starts PC Care with Windows. It is off until you turn it on. Without it, PC Care watches only while it is open.
- **On this PC**: a message that stays until you answer it, a flashing taskbar button and a red dot. Critical incidents are repeated up to four times.
- **Email**: from your own Gmail, Yahoo or iCloud address to yourself. You need an **app password**, not your normal password; PC Care shows the steps. Outlook.com is not supported.
- **WhatsApp**: through Meta's official business service and your own Meta account. Setting it up takes about 20 minutes, and Meta may charge a small fee per message. Email is easier and free.

Messages say how serious it is, the kind of incident and the time. They never name your PC, files, programs or addresses, and never contain links. Several alerts are merged into one message. Use **Test** to check that they reach you. An alert can be late or not arrive if the PC is off, offline or attacked.

IT teams can choose a folder for an **incident log** that Wazuh, Elastic, Splunk and similar tools can collect.

### Updates and privacy

**Detection rules** come from our website. PC Care tells you when new ones are ready. Choose **Approve and update**, or tick **Update this automatically from now on**. They are used only if our signature is valid and a test scan works; otherwise the old rules stay. You can also refresh the public security lists and Microsoft Defender's definitions here.

**Privacy lock** lists every connection PC Care started.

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

No account, ads, analytics, telemetry or crash uploads. We never receive your files, app list or history. PC Care connects for the daily security lists, when you open Updates or install an update, when it looks for or downloads detection rules, when it sends an email or WhatsApp alert you turned on, and when you click a link. Full details: [Privacy Policy](flowdeck-privacy-policy.html).

## Common questions

**I got a critical alert. What now?** Open PC Care and read the incident. If you did not expect it, turn off Wi-Fi, do not sign in to your bank or email on that PC, and follow the steps. If money or accounts are involved, call your bank and the police.

**I used the free beta. What now?** Your copy keeps working under the terms you accepted with it. It will not get the new features. If you are on the founders list, the founders' price still stands; email us once PC Care is in the Store.

**Who is responsible if something goes wrong?** You use PC Care at your own risk and responsibility: you decide what it changes, so read each preview and keep a backup. As far as the law allows, the developer, The Streamic and its team are not responsible for damage, loss or misuse. Your statutory rights as a consumer stay the same. Full terms: the Licence Agreement, sections 11 to 13.

**How do refunds work?** Microsoft takes payment and handles Store refunds. Your legal rights as a consumer also apply.

**Is there support?** You can report a fault to feedback@thestreamic.in. We aim to reply within 10 working days. There is no phone, live or remote support.

**Will it make my PC faster?** It does not promise that. It shows what uses your space and resources, and lets you decide.

**How do I remove PC Care?** Uninstall it in Settings > Apps. For the Store edition, Windows also removes its history and settings. Files in the review folder stay, with a note of where they came from, so check that folder first. PDF reports and shared summaries stay until you delete them.

## Report a security problem

Email feedback@thestreamic.in with the subject "PC Care security". Please do not publish details until a fix is available or 90 days have passed.
