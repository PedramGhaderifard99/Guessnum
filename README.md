# Guess the Number

A small browser game written in plain HTML, CSS and JavaScript — no build step, no dependencies. The page picks a random number and you try to find it by following "too high" / "too low" hints.

## How to play

1. Start the page (see *Running it locally* below) and type a whole number in the box.
2. Click **hads bezan** (make a guess).
3. The page tells you whether your guess is bigger or smaller than the secret number.
4. Keep guessing until you hit it, then press **newgame** to reset and play again.

The secret number is drawn from **1 to 100**.

## Running it locally

Because the page loads `style.css` and `script.js`, open it through a local server rather than by double-clicking the file:

```bash
cd JS.HTML
python3 -m http.server 8099 --bind 127.0.0.1
```

Then visit <http://127.0.0.1:8099/index.html>.

## Project structure

| Path | Purpose |
| --- | --- |
| `JS.HTML/index.html` | Game page: heading, input, guess/new-game buttons, result text |
| `JS.HTML/script.js` | Game logic: random number, guess checking, reset |
| `JS.HTML/style.css` | Layout and styling for the game |
| `JS.HTML/opt.html` | Scratch page from a lesson on `switch` / `if` (not part of the game) |
| `JS.HTML/JS.HTML` | Scratch page from a lesson on variables and `console.log` (not part of the game) |

## How the game works

- `script.js` draws `secretnumber` once with `Math.floor(Math.random() * 100) + 1`.
- A click on **hads bezan** reads the input as a number, rejects anything outside 1–100, and compares it with the secret.
- A correct guess prints `dorost hads zadi` and disables the guess button.
- **newgame** draws a fresh number, clears the input, re-enables the button and shows `NewGame`.

## Known issues

- **Enter doesn't submit.** The guess handler is attached only to the button's `click` event, so you must click after typing.
- **Range label is misleading.** The page says "between 0 and 100", but the secret number is drawn from 1 to 100 and `0` is rejected.
- **Decimals are accepted.** A value like `50.5` passes the 1–100 check and is compared as a number.
- **`opt.html` doesn't run.** Its inline script has syntax errors (`case"1"` without a colon, and an empty `if()` condition).
- **Copy and accessibility.** The heading reads "GEUSS" instead of "GUESS", the input has no associated `<label>`, and the result paragraph is not announced to screen readers.

## Notes

- `.freebuff/` holds local tooling metadata and is git-ignored; it is not part of the project.
- There is no test suite or linter — `node --check JS.HTML/script.js` is enough to catch syntax errors.
