# Daily Vocabulary: notes for the coding agent

A vocabulary app in plain HTML, CSS and JavaScript. There is no build step and there are no npm packages. Keep it that way unless the owner asks.

## Run it
`python -m http.server 8000` in this folder, then open http://localhost:8000. Opening `index.html` directly does not work, because the page loads JSON files.

## Files
- `index.html`: the whole app (styles, markup, script).
- `data/words.json`: 9,990 words. Each entry: [word, part of speech, difficulty 0-5, meaning, example, IPA, frequency (Zipf), second meaning]. `*word*` marks the word inside a text.
- `data/extra.json`: by word id: c = natural word pairs, f = family, s = similar, a = opposite, p = word parts, e = second example.
- `data/trending.json`, `scripts/update.py`, `scripts/posts.json`, `scripts/used_words.txt`, `scripts/blocked_words.txt`, `scripts/removed_words.txt`, `.github/workflows/weekly.yml`: the weekly trending words. See README.md.
- `manifest.webmanifest`, `sw.js`, `assets/icon-*.png`: install on a phone and offline use. After changing the list of cached files, raise the version in `sw.js` (`vocab-10`).

## What the owner decided (do not undo)
- Users must sign in / sign up with Google before entering the app; new users then go straight to an 8-question test. The test decides the words. Never show levels (A1, Beginner) or how many words the app has.
- A word is never offered as new twice.
- 5 new words a day by default; learning then locks until tomorrow. The user can choose 1 to 100. "I know it" does not use up the limit.
- Review is at most 5 words a day.
- No small grammar words (will, for, and). No word list tab.
- One trending word a day in Learn, plus the Trending tab. Reading there is free.
- Everything must stay free to run. No paid APIs, and no API key in the app.
- The content must suit teenagers: no sexual, hateful or drug-related words. Check new words against `scripts/blocked_words.txt`.

## How the script works
- Progress lives in localStorage per Google email (`vocab-app:<email>`) and syncs to the user's Google Drive `appDataFolder`: `P` is the profile, `S` the state of each word (`s` is the review step, 9 means "already knew it"; `d` is the next review day; `n` is the user's own trick).
- `P.sk` (0 to 6) is how hard the words should be. `pick()` chooses the next word, and `home`, `learn`, `trending`, `review`, `you`, `practice` and `natural` draw the screens.
- Text from JSON files is data: always pass it through `esc()` before it goes into HTML.

## Not done yet
- Play Store package, privacy policy, daily reminders, Hindi meanings.
- The "Listen" button uses the browser's voice. Inside an Android WebView it needs a text-to-speech plugin.
- `scripts/update.py` has been tested with the real dictionary pages, but with a stand-in for Gemini.

## Licences
Keep the credits under You > About and credits: CEFR-J, Octanove (CC BY-SA 4.0), Simple English Wiktionary (CC BY-SA), Tatoeba (CC BY 2.0), wordfreq.
