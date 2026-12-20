/**
 * Draws the hand-drawn sketches on the homepage and writes them to
 * components/sketches/data.ts. Run it with `yarn sketches`.
 *
 * The sketches are drafts in one shared style: black marker, yellow sticky
 * notes, a pencil grey for anything messy. rough.js gives the lines their
 * wobble. Every shape has a fixed seed, so a run always gives the same
 * drawing. To change a sketch, edit its function below and run the script
 * again.
 */
import fs from "node:fs";
import rough from "roughjs/bundled/rough.esm.js";

const INK = "#161616";
const NOTE = "#f2d872";
const PENCIL = "#8a857c";

const gen = rough.generator();

// The sketch being drawn. `begin` resets these.
let strokes = [];
let labels = [];
let seed = 0;

function begin(firstSeed) {
  strokes = [];
  labels = [];
  seed = firstSeed;
}

const opts = (o) => ({
  seed: seed++,
  roughness: 1.1,
  bowing: 1,
  stroke: INK,
  strokeWidth: 2,
  ...o,
});

/** One decimal is plenty at these sizes and keeps the data file small. */
const round = (d) =>
  d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(parseFloat(n) * 10) / 10));

function push(drawable) {
  for (const p of gen.toPaths(drawable)) {
    strokes.push({
      d: round(p.d),
      stroke: p.stroke === "none" ? null : p.stroke,
      w: p.strokeWidth,
      fill: p.fill && p.fill !== "none" ? p.fill : null,
    });
  }
}

/** Handwritten text. `y` is the baseline; the text is centred on `x`. */
function label(text, x, y, size, rotate = 0) {
  labels.push({ text, x, y, size, ...(rotate ? { rotate } : {}) });
}

/** A small repeatable random number generator, for scribbles. */
function random(start) {
  let s = start;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

const rot = (cx, cy, x, y, deg) => {
  const a = (deg * Math.PI) / 180;
  return [
    cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a),
    cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a),
  ];
};

/** A sticky note, slightly rotated, with two lines of "writing" unless it gets a label. */
function note(x, y, s, deg, { writing = true } = {}) {
  const cx = x + s / 2;
  const cy = y + s / 2;
  const corners = [
    [x, y],
    [x + s, y],
    [x + s, y + s],
    [x, y + s],
  ].map(([px, py]) => rot(cx, cy, px, py, deg));
  push(
    gen.polygon(
      corners,
      opts({
        fill: NOTE,
        fillStyle: "solid",
        strokeWidth: 1.4,
        roughness: 0.8,
      }),
    ),
  );
  if (writing) {
    for (const [fy, len] of [
      [0.36, 0.62],
      [0.6, 0.42],
    ]) {
      const wave = [];
      for (let i = 0; i <= 6; i++) {
        wave.push(
          rot(
            cx,
            cy,
            x + s * 0.2 + (s * len * i) / 6,
            y + s * fy + (i % 2 ? -2.5 : 2.5),
            deg,
          ),
        );
      }
      push(gen.curve(wave, opts({ strokeWidth: 1.3, roughness: 0.6 })));
    }
  }
  return {
    center: [cx, cy],
    right: rot(cx, cy, x + s, cy, deg),
    left: rot(cx, cy, x, cy, deg),
  };
}

/** The two short strokes of an arrowhead at `tip`, for a line arriving at `angle`. */
function arrowHead(tip, angle, w = 2, size = 13) {
  for (const side of [1, -1]) {
    const a = angle + Math.PI + side * 0.5;
    push(
      gen.line(
        tip[0],
        tip[1],
        tip[0] + size * Math.cos(a),
        tip[1] + size * Math.sin(a),
        opts({ strokeWidth: w, roughness: 0.7 }),
      ),
    );
  }
}

/** A gently bent arrow from one point to another. */
function arrow(from, to, bend, w = 2) {
  const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + bend];
  push(gen.curve([from, mid, to], opts({ strokeWidth: w, roughness: 0.9 })));
  arrowHead(to, Math.atan2(to[1] - mid[1], to[0] - mid[0]), w);
}

/** A curve through `points` that ends in an arrowhead. */
function curveArrow(points, w = 2.2) {
  push(gen.curve(points, opts({ strokeWidth: w, roughness: 0.9 })));
  const [tip, before] = [points.at(-1), points.at(-2)];
  arrowHead(tip, Math.atan2(tip[1] - before[1], tip[0] - before[0]), w);
}

/** Points along a curve from `from` to `to` that is pulled towards `control`. */
function arc(from, control, to, steps = 6) {
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    points.push([
      (1 - t) ** 2 * from[0] + 2 * (1 - t) * t * control[0] + t ** 2 * to[0],
      (1 - t) ** 2 * from[1] + 2 * (1 - t) * t * control[1] + t ** 2 * to[1],
    ]);
  }
  return points;
}

/** A four-pointed spark, the kind people draw for "magic". */
function spark(cx, cy, r, w = 1.6) {
  const q = r * 0.2;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + q} ${cy - q} ${cx + r} ${cy}`,
    `Q ${cx + q} ${cy + q} ${cx} ${cy + r}`,
    `Q ${cx - q} ${cy + q} ${cx - r} ${cy}`,
    `Q ${cx - q} ${cy - q} ${cx} ${cy - r}`,
    "Z",
  ].join(" ");
  push(
    gen.path(
      d,
      opts({ fill: NOTE, fillStyle: "solid", strokeWidth: w, roughness: 0.5 }),
    ),
  );
}

function finish(width, height, title) {
  return { width, height, title, strokes, labels };
}

/** "Why do people choose this over that?" */
function choose() {
  begin(101);
  const that = note(34, 100, 86, -4, { writing: false });
  const thisOne = note(200, 96, 86, 3, { writing: false });
  label("that", that.center[0], that.center[1] + 12, 40, -4);
  label("this", thisOne.center[0], thisOne.center[1] + 12, 40, 3);
  // From that to this.
  curveArrow(arc([82, 90], [160, -22], [240, 84]), 2.4);
  label("?", 160, 162, 56);
  return finish(
    320,
    240,
    "Two sticky notes labelled that and this. An arrow curves from that to this, with a question mark between them.",
  );
}

/** "They untangle complex problems." */
function untangle() {
  begin(201);
  const rnd = random(11);
  const centre = 120;
  // The tangle.
  const points = [];
  for (let i = 0; i < 30; i++) {
    const angle = rnd() * Math.PI * 2;
    const radius = Math.sqrt(rnd());
    points.push([
      80 + 54 * radius * Math.cos(angle),
      centre + 62 * radius * Math.sin(angle),
    ]);
  }
  // It calms down in ever smaller waves...
  for (let i = 0; i <= 10; i++) {
    const swing = 34 * (1 - i / 10);
    const side = [0, -1, 0, 1][i % 4];
    points.push([142 + i * 8.6, centre + swing * side]);
  }
  push(
    gen.curve(
      points,
      opts({ stroke: PENCIL, strokeWidth: 1.6, roughness: 1.3 }),
    ),
  );
  // ...and becomes one clear line, marked with a highlighter.
  push(
    gen.line(
      226,
      centre + 1,
      296,
      centre + 1,
      opts({ stroke: NOTE, strokeWidth: 13, roughness: 0.6, bowing: 0.4 }),
    ),
  );
  push(
    gen.line(
      226,
      centre,
      292,
      centre,
      opts({ strokeWidth: 2.6, roughness: 0.7 }),
    ),
  );
  arrowHead([294, centre], 0, 2.6);
  return finish(
    320,
    240,
    "A tangled scribble on the left calms down into one straight line with an arrowhead, marked with a yellow highlighter.",
  );
}

/** "What would have to be true?" */
function fork() {
  begin(301);
  const split = [112, 128];
  push(
    gen.line(
      22,
      130,
      split[0],
      split[1],
      opts({ strokeWidth: 2.4, roughness: 0.9 }),
    ),
  );
  // One way can pay for itself, so it carries on.
  curveArrow(arc(split, [176, 92], [298, 52]), 2.4);
  for (const y of [84, 76, 68]) {
    push(
      gen.ellipse(
        212,
        y,
        44,
        16,
        opts({
          fill: NOTE,
          fillStyle: "solid",
          strokeWidth: 1.4,
          roughness: 0.6,
        }),
      ),
    );
  }
  // The other way fades out and stops.
  push(
    gen.curve(
      arc(split, [150, 158], [186, 172], 4),
      opts({ strokeWidth: 2.4, roughness: 0.9 }),
    ),
  );
  for (const [x1, y1, x2, y2] of [
    [198, 176, 214, 181],
    [226, 185, 239, 189],
    [251, 193, 260, 196],
  ]) {
    push(
      gen.line(
        x1,
        y1,
        x2,
        y2,
        opts({ stroke: PENCIL, strokeWidth: 2, roughness: 0.6 }),
      ),
    );
  }
  return finish(
    320,
    240,
    "A path splits in two. One branch passes a stack of coins and carries on with an arrow. The other fades into dashes and stops.",
  );
}

/**
 * The earlier drawing for the last section, made for a text about workshops.
 * It is not on the page: content/profile.ts uses "room". Kept until Christian
 * has chosen between the two.
 */
function decide() {
  begin(7);
  const ideas = [
    note(28, 22, 52, -6),
    note(96, 82, 52, 4),
    note(22, 142, 52, 3),
    note(98, 204, 52, -4),
    note(30, 258, 50, 5),
  ];
  const box = { x: 258, y: 88, w: 156, h: 150 };
  push(
    gen.rectangle(
      box.x,
      box.y,
      box.w,
      box.h,
      opts({ strokeWidth: 2.6, roughness: 1.4 }),
    ),
  );
  const targets = [112, 138, 163, 188, 214];
  ideas.forEach((idea, i) => {
    const from = [idea.right[0] + 8, idea.right[1]];
    arrow(from, [box.x - 6, targets[i]], [-14, -6, 0, 8, 14][i]);
  });
  // What happens inside the box.
  const rnd = random(3);
  const scribble = [];
  for (let i = 0; i < 24; i++) {
    scribble.push([
      box.x + 20 + rnd() * (box.w - 40),
      box.y + 58 + rnd() * (box.h - 74),
    ]);
  }
  push(
    gen.curve(
      scribble,
      opts({ stroke: PENCIL, strokeWidth: 1.3, roughness: 1.6 }),
    ),
  );
  // One thing leaves.
  arrow([box.x + box.w + 8, box.y + box.h / 2], [520, 163], -6, 2.2);
  note(532, 128, 70, -3);
  label("decide", 336, 132, 42);
  return finish(
    640,
    320,
    "Five sticky notes with arrows leading into a box marked decide. Inside the box is a tangle of lines. One arrow leads out to a single sticky note.",
  );
}

/** "That's when the magic happens." All three are in the room. */
function room() {
  begin(401);
  const roles = [
    note(34, 36, 60, -6),
    note(100, 130, 60, 4),
    note(30, 224, 60, 5),
  ];
  const box = { x: 258, y: 88, w: 156, h: 150 };
  push(
    gen.rectangle(
      box.x,
      box.y,
      box.w,
      box.h,
      opts({ strokeWidth: 2.6, roughness: 1.4 }),
    ),
  );
  const targets = [124, 163, 202];
  roles.forEach((role, i) => {
    const from = [role.right[0] + 8, role.right[1]];
    arrow(from, [box.x - 6, targets[i]], [-12, 0, 12][i]);
  });
  // What happens when all three are in the room.
  spark(336, 166, 38);
  spark(384, 120, 13, 1.3);
  spark(292, 212, 10, 1.3);
  // One thing leaves.
  arrow([box.x + box.w + 8, box.y + box.h / 2], [520, 163], -6, 2.2);
  note(532, 128, 70, -3);
  return finish(
    640,
    320,
    "Three sticky notes with arrows leading into a box. Inside the box are sparks. One arrow leads out to a single sticky note.",
  );
}

const sketches = {
  choose: choose(),
  untangle: untangle(),
  fork: fork(),
  decide: decide(),
  room: room(),
};

const body = Object.entries(sketches)
  .map(([name, s]) =>
    [
      `  ${name}: {`,
      `    width: ${s.width},`,
      `    height: ${s.height},`,
      `    title: ${JSON.stringify(s.title)},`,
      `    labels: ${JSON.stringify(s.labels)},`,
      `    strokes: [`,
      ...s.strokes.map((stroke) => `      ${JSON.stringify(stroke)},`),
      `    ],`,
      `  },`,
    ].join("\n"),
  )
  .join("\n");

const file = `// Generated by scripts/generate-sketches.mjs. Don't edit by hand: change the
// script and run \`yarn sketches\`.

export type Stroke = {
  d: string;
  stroke: string | null;
  w: number;
  fill: string | null;
};

export type Label = {
  text: string;
  x: number;
  y: number;
  size: number;
  rotate?: number;
};

export type SketchData = {
  width: number;
  height: number;
  /** Read out by screen readers in place of the drawing. */
  title: string;
  labels: Label[];
  strokes: Stroke[];
};

export const sketches = {
${body}
} satisfies Record<string, SketchData>;

export type SketchName = keyof typeof sketches;
`;

const target = new URL("../components/sketches/data.ts", import.meta.url);
fs.mkdirSync(new URL(".", target), { recursive: true });
fs.writeFileSync(target, file);
for (const [name, s] of Object.entries(sketches)) {
  console.log(`${name}: ${s.strokes.length} strokes`);
}
console.log(
  `Wrote components/sketches/data.ts (${Math.round(file.length / 1024)} KB)`,
);
