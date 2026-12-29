# OurKidsTV

A free 1990s-style TV for young children. It plays 900 gentle stories on 25 channels from official YouTube channels, and falls asleep when the time a grown-up chose is over.

**Unofficial project.** Not connected to, or approved by, the shows, their studios or YouTube. All shows, names and characters belong to their owners.

## Use it

Open the website link on a computer, tablet or phone. A grown-up agrees to the terms, chooses a 4-digit code, and picks how long to watch.

- **On a big TV:** open the same address in the TV's browser with `?tv` at the end.
- **Choose shows, a daily limit, bedtime and ages:** Grown-ups → Define desired shows, limits and bedtime.
- **Add a show:** on the same page, choose Add a show and paste a YouTube link or playlist. Use Copy to share to send your show to another family. The full guide is in `add-a-show.html`.
- **Subtitles:** the Subtitles button turns YouTube's English subtitles on or off. Many are automatic, so small mistakes happen, and some videos have none.
- **Need ideas?** See the show list in `shows.html`.

Settings stay on each device, so sharing the link shares nothing about your family.

## Make your own version

1. Sign in to a free GitHub account and press **Fork** at the top of this page.
2. In your copy, open **Settings**, then **Pages**.
3. Under Branch, choose **main** and **/ (root)**, then **Save**.
4. After up to 10 minutes, your own TV is at `https://YOUR-NAME.github.io/REPOSITORY-NAME/`.

To change the shows for everyone who uses your link, open `shows.js`, press the pencil, edit, and press **Commit changes**. The instructions are at the top of that file. GitHub keeps every earlier version, so a mistake can be undone.

## The files

| File | What it is |
| --- | --- |
| `shows.js` | The channels and stories. The one to edit |
| `shows.html` | The suggested show list for families |
| `add-a-show.html` | Guide for parents: how to add their own shows |
| `index.html` | The page and its look |
| `app.js` | How the TV works |
| `terms.html` | Terms and privacy. Keep it correct if you change the app |
| `fonts.css`, `qr.js` | Lettering, and the square code for the tablet remote |

## If you publish a copy

- Use official channels only, and watch a little of each show first.
- Keep it free, keep the unofficial note, and do not cover or change YouTube's player or its ads.
- Do not add ads, sign-ups or visitor tracking. The app is for children, and privacy laws for children may apply to you.
- YouTube's [rules for developers](https://developers.google.com/youtube/terms/developer-policies) ask that an app for children is reported to Google as child-directed. [Google explains how](https://support.google.com/webmasters/answer/3221080).
- The tablet remote uses free public relay services and is off by default. It suits one home, not a large group.

## License

The code is under the [MIT license](LICENSE). It covers only the code, not the shows. The lettering (Archivo, VT323, Gochi Hand) is under the [SIL Open Font License](OFL.txt), and `qr.js` is by Kazuhiko Arase under the MIT license.
