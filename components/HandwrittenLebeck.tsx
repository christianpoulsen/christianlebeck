import { Fragment, useId, type CSSProperties } from "react";
import {
  capHeight,
  fullStop,
  letters,
  unitsPerEm,
  type Glyph,
} from "@/components/handwritten/lebeck";

/**
 * The handwriting is set a little larger than the type around it: its small
 * letters are lower than the serif's, and its tall ones then rise just above
 * the capitals.
 */
const SCALE = 1.15;
/** The left edge of the drawing, just before the L. */
const LEFT = 70;
/** Room after the last shape. */
const RIGHT = 4;
/** Room around a letter inside its mask, so the mask never trims its edge. */
const MARGIN = 20;

/** How the pen moves. Lengths are in font units, times in milliseconds. */
const PEN = {
  /** Before the first stroke, so the greeting is read first. */
  wait: 700,
  /** The line that uncovers a letter: a little wider than the letter's own stroke. */
  width: 100,
  /** Font units per millisecond. */
  speed: 5.2,
  /** Added to every stroke, for setting the pen down and getting going. */
  perStroke: 70,
  /** Pen in the air: to the next letter, within a letter, before the full stop. */
  toNextLetter: 70,
  withinLetter: 50,
  toFullStop: 90,
};

type PlannedStroke = {
  d: string;
  width: number;
  /** A dash as long as the route, and a gap that is longer still. */
  dash: string;
  /** The dash offset at which nothing of the route shows. */
  hidden: number;
  /** When the stroke starts, and how long it takes. */
  start: number;
  time: number;
  within?: string;
};

function points(list: string): [number, number][] {
  return list.split(" ").map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return [x, y];
  });
}

/** Give every stroke its place in time: one after another, with the pen lifted in between. */
function plan(glyphs: Glyph[]): PlannedStroke[][] {
  let clock = PEN.wait;
  return glyphs.map((glyph, g) =>
    glyph.strokes.map((stroke, s) => {
      const route = points(stroke.route);
      const length = route
        .slice(1)
        .reduce(
          (sum, [x, y], i) =>
            sum + Math.hypot(x - route[i][0], y - route[i][1]),
          0,
        );
      if (!stroke.joined && (g > 0 || s > 0)) {
        if (s > 0) clock += PEN.withinLetter;
        else clock += glyph === fullStop ? PEN.toFullStop : PEN.toNextLetter;
      }
      const start = clock;
      const time = Math.round(PEN.perStroke + length / PEN.speed);
      clock += time;
      const dash = Math.ceil(length) + 1;
      return {
        d: `M${route.map(([x, y]) => `${x} ${y}`).join("L")}`,
        width: stroke.width ?? PEN.width,
        dash: `${dash} ${dash + 10}`,
        hidden: dash + 2,
        start,
        time,
        within: stroke.within,
      };
    }),
  );
}

type Props = {
  /**
   * Write the name stroke by stroke when the page opens, instead of showing
   * it at once. Visitors who prefer reduced motion get it at once.
   */
  written?: boolean;
  /** End with a full stop, for the end of a sentence. */
  fullStop?: boolean;
};

/**
 * "Lebeck" in handwriting, to follow "Christian" set in type. Screen readers
 * and search engines get the name as plain text.
 */
export function HandwrittenLebeck({
  written = false,
  fullStop: withFullStop = false,
}: Props) {
  const id = useId();
  const glyphs = withFullStop ? [...letters, fullStop] : letters;
  const width = Math.max(...glyphs.map((glyph) => glyph.box[2])) + RIGHT - LEFT;
  const strokes = written ? plan(glyphs) : null;
  const em = (units: number) =>
    `${((units / unitsPerEm) * SCALE).toFixed(3)}em`;

  return (
    <>
      <span className="sr-only">Lebeck{withFullStop && "."}</span>
      {/* The box runs from the baseline up to the height of a capital. Taller
          and deeper strokes reach out of it, so the line keeps its height. */}
      <svg
        viewBox={`${LEFT} ${-capHeight} ${width} ${capHeight}`}
        aria-hidden="true"
        fill="currentColor"
        className="inline overflow-visible align-baseline"
        style={{ width: em(width), height: em(capHeight) }}
      >
        {glyphs.map((glyph, g) => {
          if (!strokes) return <path key={g} d={glyph.outline} />;

          // The letter is hidden behind a mask. Each stroke is a white line
          // in the mask, drawn along its length (see .pen-stroke in
          // globals.css), and shows the letter where it has passed. When the
          // last stroke is done the whole mask turns white, so the finished
          // letter is exactly the plain shape.
          const [left, top, right, bottom] = glyph.box;
          const box = {
            x: left - MARGIN,
            y: top - MARGIN,
            width: right - left + 2 * MARGIN,
            height: bottom - top + 2 * MARGIN,
          };
          const last = strokes[g][strokes[g].length - 1];
          return (
            <Fragment key={g}>
              <mask id={`${id}-${g}`} maskUnits="userSpaceOnUse" {...box}>
                {strokes[g].map((stroke, s) => (
                  <path
                    key={s}
                    d={stroke.d}
                    className="pen-stroke"
                    fill="none"
                    stroke="#fff"
                    strokeWidth={stroke.width}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={stroke.dash}
                    clipPath={
                      stroke.within ? `url(#${id}-${g}-${s})` : undefined
                    }
                    style={
                      {
                        "--pen-hidden": stroke.hidden,
                        "--pen-start": `${stroke.start}ms`,
                        "--pen-time": `${stroke.time}ms`,
                      } as CSSProperties
                    }
                  />
                ))}
                <rect
                  {...box}
                  className="pen-done"
                  fill="#fff"
                  style={
                    {
                      "--pen-start": `${last.start + last.time}ms`,
                    } as CSSProperties
                  }
                />
              </mask>
              {strokes[g].map(
                (stroke, s) =>
                  stroke.within && (
                    <clipPath key={s} id={`${id}-${g}-${s}`}>
                      <polygon points={stroke.within} />
                    </clipPath>
                  ),
              )}
              <path d={glyph.outline} mask={`url(#${id}-${g})`} />
            </Fragment>
          );
        })}
      </svg>
    </>
  );
}
