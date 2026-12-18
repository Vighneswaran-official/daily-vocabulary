# Daily Vocabulary: the app and its weekly words (free)

This folder is the whole app plus the program that adds new trending words every Monday at about 6:43 am (India time). One free GitHub repository runs both. People open the app from a link, and can install it on an Android phone from Chrome.

Everything it uses has a free plan: GitHub hosts and runs it, dictionary websites supply the words, and Google's Gemini writes the lessons. Don't add a payment card or turn on billing for Gemini, and it can't charge you. If a free limit is reached, it simply adds nothing that week and tries again the next.

## Set it up once (about 20 minutes)

1. **Create the repository.** Make a free account on github.com, then a new **public** repository, for example `daily-vocabulary`. Upload everything in this folder, including the hidden `.github` folder (with `.github/workflows/weekly.yml`). If your computer hides `.github`, use "Add file > Create new file" on GitHub, name it `.github/workflows/weekly.yml`, and paste in its contents.
2. **Put the app online.** In the repository open Settings > Pages. Under "Branch" choose `main` and `/ (root)`, then Save. After a few minutes your app is at `https://YOUR-NAME.github.io/daily-vocabulary/`.
3. **Add your free AI key.** Go to aistudio.google.com, sign in with a Google account and create an API key. In the repository open Settings > Secrets and variables > Actions > New repository secret. Name: `GEMINI_API_KEY`. Value: your key. Never put the key in a file, in the app or in a chat.
4. **Test the weekly words.** Open the Actions tab, choose "Weekly trending words", then "Run workflow". After a few minutes the run's summary lists the new words, and the ones that were left out and why. The app finds them by itself.
5. **Install it on a phone.** Open your link in Chrome on Android, open the menu and choose "Install app" or "Add to Home screen".

## Good to know

- Each person's progress is saved in the browser on their own phone, and can optionally be backed up to their own Google Drive (`You > Google account backup`) after setting a free Google OAuth Client ID.
- Users can add their own custom words under `You > My words`.
- After the first visit the app also opens without internet.
- App files: `index.html`, `manifest.webmanifest`, `sw.js`, `assets/` (icons), and `data/` (`words.json`, `extra.json`, `trending.json`).
- Weekly updater: `scripts/` (`update.py`, `posts.json`, `used_words.txt`, `blocked_words.txt`, `removed_words.txt`) and `.github/workflows/weekly.yml`.
- Keep the credits under You > About and credits. The word list's licences require them.

## Where the words come from

- **Cambridge Dictionary New Words blog:** new words, modern phrases, and slang its editors have noticed entering everyday English. It goes back many years, so the list won't run dry soon.

The program takes only the word and a link from the post. The meaning, examples and tip are written fresh, and a meaning that copies the dictionary is thrown away. Read the site's terms before you publish a commercial app, and keep the source link visible.

## What is checked

- The word is not in the app's main list, not an earlier trending word, and not another form of one (mog / mogging).
- The word and its source come from the dictionary page, never from the AI.
- Nothing in it is on the blocked list.
- A second AI request looks for wrong meanings and unsuitable words, and rejects when unsure.

If anything goes wrong, nothing changes and the app keeps the words it has.

## Everyday use

- **Look at the new words each week.** The checks are strict, not perfect.
- **Remove a word:** delete its entry in `data/trending.json` and add the word to `scripts/removed_words.txt`.
- **If it stops with "The free AI did not answer":** Google may have renamed its free models. Put a current name at the front of `MODELS` in `scripts/update.py`.
- **Change the number of words or the day:** `WORDS_PER_WEEK` in `scripts/update.py`, or the `cron` line in `.github/workflows/weekly.yml`.
- **When the app's main word list changes,** update `scripts/used_words.txt` (one word per line).
