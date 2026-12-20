import {
  sketches,
  type SketchData,
  type SketchName,
} from "@/components/sketches/data";

/**
 * A hand-drawn sketch. The drawings are made by scripts/generate-sketches.mjs
 * and are drafts: replace them with Christian's own sketches when there are
 * some.
 */
export function Sketch({
  name,
  className,
}: {
  name: SketchName;
  className?: string;
}) {
  const sketch: SketchData = sketches[name];
  const titleId = `sketch-${name}`;

  return (
    <svg
      viewBox={`0 0 ${sketch.width} ${sketch.height}`}
      role="img"
      aria-labelledby={titleId}
      className={className}
    >
      <title id={titleId}>{sketch.title}</title>
      {sketch.strokes.map((stroke, i) => (
        <path
          key={i}
          d={stroke.d}
          stroke={stroke.stroke ?? "none"}
          strokeWidth={stroke.w}
          fill={stroke.fill ?? "none"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {sketch.labels.map((label) => (
        <text
          key={label.text}
          x={label.x}
          y={label.y}
          fontSize={label.size}
          textAnchor="middle"
          transform={
            label.rotate
              ? `rotate(${label.rotate} ${label.x} ${label.y})`
              : undefined
          }
          className="fill-ink font-hand"
        >
          {label.text}
        </text>
      ))}
    </svg>
  );
}
