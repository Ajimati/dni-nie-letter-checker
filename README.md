# Spanish DNI and NIE validator (runs in your browser)

Check the control letter of a Spanish DNI or NIE the moment it is typed.

## What problem does this solve?

A DNI is eight digits plus a letter, and the letter is the remainder of the number divided by 23, looked up in a fixed table. A NIE swaps its leading X, Y or Z for 0, 1 or 2 first. Checking it client-side stops the commonest data-entry errors before they reach an identity verification service.

## Example

The logic lives in `src/core.js` and has no DOM dependency, so you can import it into your own page or bundler too:

```js
import { validateSpanishId } from "./src/core.js";

const result = validateSpanishId("x-1234567-l");
console.log(result);
```

## Install and run

Open `index.html` through any static server. ES modules do not load from `file://`, so from the repository folder:

```bash
cd dni-nie-letter-checker
python -m http.server 8000
# then open http://localhost:8000
```

Everything runs in the browser and nothing is uploaded. To host it, publish the repo with GitHub Pages (Settings, Pages, deploy from the main branch).

## Details

- Upper-cases the input and drops spaces and dashes.
- Recognises DNI (8 digits + letter) and NIE (X, Y or Z + 7 digits + letter).
- Maps the NIE prefix to a digit, takes the number modulo 23 and compares the result with the letter from the TRWAGMYFPDXBNJZSQVHLCKE table.
- Returns the letter it expected, so a form can show a precise message.

## Caveats

- Only DNI and NIE. Company tax numbers (CIF) and the special NIF forms are not covered.
- A correct letter proves the number is well formed, not that it belongs to a person.

## Checking it works

`node --test` runs the test suite. Every case is a small input and the output it must produce, kept in `test/cases.json`.

## When you outgrow this

To go from a well-formed number to a verified person, FaceOnLive's ID document recognition and face recognition SDKs read the card and compare its photo with a selfie.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
