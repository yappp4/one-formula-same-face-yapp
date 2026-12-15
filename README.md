# One Formula, Same Face

[![make.fun](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/yappp4/one-formula-same-face-yapp/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/yappp4/one-formula-same-face-yapp/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

A small Node program that writes one reusable AI image formula to
`entry.txt`: a face lock and a light lock that are pasted verbatim into
every render, a prompt template with fill-in slots, one example
character (Mara Voss, 34) carried through three scenes, and a quality
checklist with a clear pass/fail per check.

## The one mechanism

Consistency comes from never paraphrasing. The FACE block pins
checkable measurements (chin 1/3 of face width, eyes 1 eye-width
apart, brows 4mm over the lids, upper lip 60% of the lower, a 3mm
mole left of the mouth, straight hairline behind the ears) and the
LIGHT block pins the render (85mm f/2.8, 4:5, seed 78448631, ISO400
grain, a 4-hex palette, 3200K key at 45° left, 5600K rim, 4:1
contrast, brown shadows). Only the bracketed slots — scene, pose,
wardrobe, camera — may change, one per render, so a stranger pasting
the formula gets Mara back, not a lookalike. A new character means
rewriting the FACE measurements and keeping everything else.

## Run

```sh
node main.ts
```

Writes `entry.txt` (994 characters) to `$MAKEFUN_OUTPUT_DIR`, else
`$MAKEFUN_BOT_DIR/output`, else an `output/` folder beside `main.ts`
(resolved from `import.meta.url`, never the working directory).

## License

MIT — see `LICENSE`.
