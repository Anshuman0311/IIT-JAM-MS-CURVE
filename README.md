# IIT JAM MS CURVE

A self-paced study desk for IIT JAM Mathematical Statistics. Work through four ten-day blocks, solve topic questions and previous papers, then take the block tests and full mocks.

**[Open the study desk](https://jam-ms-study-desk-2027.prakhar263mishra.chatgpt.site/)** · [Download the laptop edition](https://github.com/Anshuman0311/IIT-JAM-MS-CURVE/archive/refs/heads/main.zip) · [Get the MIT lectures](https://github.com/Anshuman0311/IIT-JAM-MS-CURVE/releases/tag/lectures-v1)

| Included | Contents |
| --- | --- |
| Study plan | 140 units in 36 topics, with a syllabus index and worked examples |
| Practice | Topic exercises, speed drills, previous questions and a retry list |
| Tests | Four block tests and four full-length mocks |
| Papers | Mathematical Statistics papers from 2005 through 2026 and the 2027 syllabus |
| Lectures | Linked videos, 177 local lessons and workshops, and 24 additional MIT OpenCourseWare recordings |

## Study offline

**Laptop.** Extract the ZIP, then open `JAM MS - Study Desk.html` in a modern browser. Keep the `PYQ` and `Study Library` folders beside it. The `web` folder contains the online edition's source and is optional for local study.

**Phone.** Open the [public desk](https://jam-ms-study-desk-2027.prakhar263mishra.chatgpt.site/) in your usual browser. To use it like an app, add it to the home screen. Open the shortcut and choose **Menu → Share & offline → Save offline**. YouTube and external readings still need internet. A browser or OS can clear stored files, so keep a progress backup.

**Extra recordings.** Extract the six [lecture packs](https://github.com/Anshuman0311/IIT-JAM-MS-CURVE/releases/tag/lectures-v1) into the extracted project folder. On Windows, you can instead run `./Get-Lectures.ps1` in PowerShell from the project folder. It verifies each archive against [SHA256SUMS](SHA256SUMS) before adding missing MP4 files. [Lecture index and course credits](LECTURES.md)

## Sync a laptop and phone

1. Open the desk where you already study. Choose **Sync devices → Start sync**. The desktop header also has a **Sync** button.
2. Scan the private QR code with your second device and select **Connect this device**. If you use a home-screen app, open that app directly and enter the code under **Menu → Sync devices → Enter a code**.
3. Keep using those browsers. Changes save locally, then sync online. The desk checks for remote changes while open and after you reconnect. Finish a timed mock on one device at a time.

The pairing code works once for ten minutes. Only use a code from your own device. **Share** sends the study link without the private code. Each person using the site has separate progress until they explicitly pair. The online desk, installed phone shortcut and laptop HTML can have different storage, so connect each copy you use.

The app encrypts your progress before sending it to the sync service. The pairing key stays in your browser. Public source files do not contain personal progress or sync keys. **Disconnect this device** keeps your local data and removes that browser's connection. It does not erase other copies. Use **Back up progress** before clearing browser data, switching browsers or moving the HTML file. Protect this backup since it is readable JSON.

## Source

The [server and web app](web/) use Vinext, a Cloudflare Worker and D1. The offline application runs from the top-level HTML file. To run a private development copy, install Node.js 22.13 or newer. Run these commands inside `web` with a fresh local database.

```sh
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_dark_ogun.sql
npm start
```

Use the local address printed by Wrangler. The public web desk requests `/api/study-sync` on its own origin. The downloaded HTML uses the live service. For a separate deployment update the desk address and public QR code in both HTML files, configure a new D1 binding called `DB`, apply the schema and use your own hosting project. The generated database, local runtime and deployment credentials are excluded.

## Credits

This independent study project is unaffiliated with IIT JAM. The issuing institutions, course authors and educators retain their rights in the papers, teaching materials and linked videos. Keep their source links and attribution with each resource. The [MIT OpenCourseWare recordings and transcript credits](LECTURES.md) include licensing details. MathJax and the QR generator include their own license notices.
