# X-ray Reading Simulator v2

v2 adds a clinic-flow mode (history, the right film, the read, a safety-net, a report), a cardiothoracic-ratio caliper on chest films, guideline lines on every result, and three more films: skin folds, a malpositioned port, and a Weber B ankle pair. The offline rules are unchanged.

The hospital zip is `dist-zip/xray-simulator-v2.zip`.

# X-ray Reading Simulator v1

Offline chest and musculoskeletal X-ray trainer for family-medicine residents. Sister in spirit to the POCUS simulator: same navy and teal screen, the same tab bar, English clinical text with an Arabic interface, and a double-click `index.html` that does not need a network.

Educational only. It does not diagnose a real patient and it is not a medical device.

## Open it with no internet

The folder is the app. There is no build step and no server.

**On a computer:** unzip `dist-zip/xray-simulator-v1.zip` if you were given the zip, then double-click `index.html`.

**On a phone:** copy the unzipped folder onto the phone (USB, or a file the hospital already has). Open `index.html` in Chrome or Safari. Pinch the film to zoom. The Level and Width sliders mimic window level and window width. Invert flips black and white. Press and hold **Compare** to peek at a normal or follow-up film; a short tap locks the comparison.

`?nosplash` skips the opening note. `?lang=ar` starts in Arabic. The clinical sentences stay English either way. Arabic labels run right to left.

Progress (finished cases, quiz and exam bests, review dates) stays in this browser's `localStorage`. If storage is blocked, the case still runs; nothing is saved and nothing is sent anywhere.

## What you can do

- **Learn** walks a case: film quality, then chest ABCDE (after RIPE) or musculoskeletal ABCS, a tap on the finding, the diagnosis, and where the patient should go.
- **Quiz** is five unseen cases: mark, diagnosis, disposition.
- **Exam** is the same with 80 seconds on the clock.
- **Review** brings back misses after a day, then three days, then a week.
- **Method** on a case shows the systematic list. **Glossary** is the short English–Arabic word list.
- **Credits** names every image, author, source URL, licence, and whether commercial use is allowed.

## Add a case

Edit only `assets/cases.js`. It is a plain script, not JSON, because a phone opened from `file://` is not allowed to `fetch` a local file.

Copy a case object inside `XR.cases` and add a matching row in `XR.credits`.

```js
{
  id: "cxr-example",          // unique
  region: "chest",            // or "msk"
  credit: "cxr-example.jpg",  // file name in XR.credits
  image: "assets/img/cxr-example.jpg",
  compare: "assets/img/cxr-normal.jpg",   // optional
  compareNote: "Different patient. Normal PA.",
  hook: "One line with no diagnosis, shown on the card.",
  dx: "The diagnosis, shown only at the end.",
  projection: "Erect PA.",
  targets: [{ id: "finding", label: "What the tap is on", cx: 0.5, cy: 0.5, r: 0.12 }],
  steps: [
    // kind "mcq": options, answer is the index. quiz:true includes it in Quiz and Exam.
    // kind "mark": targetIds lists target ids. A tap inside any of them scores.
    // phase is one of ripe, airway, breath, heart, diaphragm, else, align, bone, joint, soft, dx, plan
  ],
  findings: ["..."],
  management: "...",
  refer: "clinic",            // or "urgent" or "emergency"
  referText: "...",
  pearl: "..."
}
```

Coordinates are fractions of the image, origin top-left. Put the image in `assets/img/`, long edge about 1200 pixels, and only if you can point at a licence that allows reuse (public domain, CC0, CC BY, CC BY-SA). Record author, source URL, licence, and commercial-use status in `XR.credits`. Say what you changed (crop, JPEG). CC BY-SA crops stay under that same licence.

Then rebuild the zip:

```bash
python3 scripts/pack.py
```

## Tests

```bash
python3 tests/run_e2e.py
```

That opens `index.html` from `file://` at a 390×844 phone size, blocks http(s), and writes screenshots under `tests/screenshots/`.

## Licence note

Application code in this folder is original. Images keep the licences in `CREDITS.md` and on the Credits screen. Fonts (Lexend, DM Sans, Noto Sans Arabic) are SIL Open Font License 1.1. Non-commercial collections (Radiopaedia, MURA, and others) are not in the default build. The Credits screen says why.
