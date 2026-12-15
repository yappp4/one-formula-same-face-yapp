// SPDX-License-Identifier: MIT
// One Formula, Same Face: a reusable AI image recipe.
// Mechanism: one verbatim LOCK block (face + style + light) is pasted
// unchanged into every render; only bracketed slots may change, so the
// same woman returns in every scene instead of a lookalike.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FACE_LOCK =
  "heart face, chin 1/3 width; almond hazel eyes 1 eye-width apart, " +
  "amber fleck left iris; straight brows 4mm over lids; narrow nose, " +
  "bridge bump; full lower lip, upper 60%, 3mm mole left of mouth; " +
  "olive skin, pores, nose freckles; black centre-part hair, straight " +
  "hairline, behind ears, collarbone-long.";

const LIGHT_LOCK =
  "photo editorial 85mm f/2.8, 4:5, seed 78448631, ISO400 grain; " +
  "palette #2B2118 #C98A5E #E8DCC8 #5E6B4F only; key 45° left 3200K, " +
  "rim 5600K behind-right, 4:1, brown shadows.";

const TEMPLATE =
  "TEMPLATE [FACE]+[SCENE=Lisbon tram stop]+[POSE=3/4, chin level]+" +
  "[WEAR=olive trench, cream knit]+[CAM=85mm eye-level]+[LIGHT]; " +
  "1 slot/render only.";

const SCENES = [
  "1) rainy tram stop, paper map.",
  "2) bakery, flour sleeve, laughing.",
  "3) rooftop dusk, wind, city behind.",
].join(" ");

const CHECK =
  "CHECK fail=regenerate: mole left of mouth? spacing/fleck? " +
  "hairline/ears? key left, brown shadows? 4 hexes only? 5 fingers, " +
  "pores, no plastic/jewellery? New face: redo FACE.";

function buildFormula(): string {
  const lines = [
    "MARA VOSS, 34: SAME FACE FORMULA",
    "FACE (verbatim): " + FACE_LOCK,
    "LIGHT (verbatim): " + LIGHT_LOCK,
    TEMPLATE,
    "3 SCENES, same mole/fleck/key: " + SCENES,
    CHECK,
  ];
  return lines.join("\n") + "\n";
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (process.env.MAKEFUN_BOT_DIR) {
    return join(process.env.MAKEFUN_BOT_DIR, "output");
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  const text = buildFormula();
  if (text.length > 1000) {
    throw new Error("formula over 1000 chars: " + text.length);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, { encoding: "utf8", mode: 0o644 });
  console.log("wrote entry.txt (" + text.length + " chars) to " + dir);
}

main();
