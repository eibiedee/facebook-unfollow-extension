# Facebook Unfollow Extension

A small Chrome extension that clears out your Facebook **Following** list in one click, while keeping the pages and people you choose.

Built because Facebook has no "unfollow all" button. Cleaning up a few hundred follows by hand means hundreds of hover, click and confirm steps.

## What it does

- Opens your Following list (profile → Friends → Following).
- Unfollows each entry through Facebook's own menus: hover, **Following**, **Unfollow**, **Update**.
- Skips anything on your keep list.
- Shows a live counter in the corner of the page and says **DONE** when finished.

## Safety built in

- **Paced:** waits between actions, so it moves at a human-like speed.
- **Stops by itself** if the tab leaves the Following list or Facebook shows a "temporarily blocked" message.
- **No data leaves your browser:** no servers, no tracking, no login details. It only uses the page you're already on.
- **Unfollow, not unfriend:** your friends list is untouched.

## Install (2 minutes)

1. Download this repo (**Code → Download ZIP**) and unzip it.
2. In Chrome, open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the `extension` folder.
4. Pin **FB Unfollow** from the puzzle-piece menu.

## Set your keep list

Open `extension/unfollow.js` and edit this line:

```js
const keep=/my favorite page|my best friend/i;
```

Put the names you want to keep, separated by `|`. Matching is case-insensitive and partial, so `zoo` keeps "City Zoo Charity".
After editing, click the reload icon on the extension in `chrome://extensions`.

## Use

1. Click the **FB Unfollow** icon on any Facebook page. It opens your Following list.
2. Click the icon again. Leave the tab open until the box says **DONE**.
3. Facebook loads about 100 names at a time. If people are left after DONE, reload the page and click again.

## Limits

- Works on **personal profiles**. Facebook Pages use a different layout and aren't supported yet.
- Facebook changes its layout often. If it stops working, the button labels in `unfollow.js` are the place to look.
- Automating actions may go against Facebook's terms. Use it on your own account, at your own risk.

## Built with

Plain JavaScript, Chrome Manifest V3. Built with [Claude Code](https://claude.com/claude-code) by [Abie](https://github.com/eibiedee).

MIT License.
