import type { Metadata } from "next";
import "./under-construction.scss";

export const metadata: Metadata = {
  title: "Under Construction | Sarah Chow",
  description: "xtchow.com is being rebuilt. Back shortly.",
  robots: { index: false, follow: false },
};

// ---------------------------------------------------------------------------
// Isometric barrier geometry
//
// Standard 2:1-ish isometric projection. Points are derived rather than
// hand-placed so the barrier stays consistent if the dimensions change.
// ---------------------------------------------------------------------------
const ISO_X = 0.866; // cos(30deg) — horizontal run per unit of length
const ISO_Y = 0.5; //  sin(30deg) — vertical rise per unit of length

const BOARD_LEN = 300;
const BOARD_H = 64;
const DEPTH = 24;
const POST_H = 90;
const POST_W = 16;

const ORIGIN = { x: 120, y: 230 }; // front-bottom-left corner of the board

/** A point on the board's bottom-front edge, `s` units along its length. */
const bot = (s: number) => [ORIGIN.x + ISO_X * s, ORIGIN.y - ISO_Y * s];
/** The matching point on the top-front edge. */
const top = (s: number) => [ORIGIN.x + ISO_X * s, ORIGIN.y - BOARD_H - ISO_Y * s];

const pts = (...points: number[][]) => points.map((p) => p.join(",")).join(" ");

/** Offset a point by `d` units along the depth axis (receding to the right). */
const back = ([x, y]: number[], d = DEPTH) => [x + ISO_X * d, y + ISO_Y * d];

/**
 * Hazard stripes lie *in* the board's front face, so each one is a
 * parallelogram running along the face diagonal and stepped along its length.
 * A clip path trims the overhang at both ends.
 */
const STRIPE_W = 30;
const STRIPE_STEP = 60;
const stripes: number[][][] = [];
for (let s = -BOARD_H; s < BOARD_LEN; s += STRIPE_STEP) {
  stripes.push([top(s), top(s + STRIPE_W), bot(s + STRIPE_W + BOARD_H), bot(s + BOARD_H)]);
}

/** One vertical post, positioned `s` units along the board. */
function Post({ s }: { s: number }) {
  const [x, y] = bot(s);
  const near = [x, y];
  const far = [x + ISO_X * POST_W, y - ISO_Y * POST_W];
  const drop = (p: number[]) => [p[0], p[1] + POST_H];

  return (
    <g>
      <polygon points={pts(near, far, drop(far), drop(near))} fill="var(--barrier-post)" />
      <polygon
        points={pts(far, back(far), drop(back(far)), drop(far))}
        fill="var(--barrier-post-side)"
      />
    </g>
  );
}

function Barrier() {
  const frontFace = [top(0), top(BOARD_LEN), bot(BOARD_LEN), bot(0)];

  return (
    <svg
      className="construction__figure"
      viewBox="40 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="An isometric construction barrier with hazard stripes"
    >
      <defs>
        <clipPath id="barrier-face">
          <polygon points={pts(...frontFace)} />
        </clipPath>
      </defs>

      {/* Ground shadows, pooled at the foot of each post */}
      <g fill="var(--barrier-shadow)">
        <ellipse cx="168" cy="311" rx="52" ry="12" transform="rotate(-6 168 311)" />
        <ellipse cx="364" cy="197" rx="50" ry="11" transform="rotate(-6 364 197)" />
      </g>

      <Post s={28} />
      <Post s={BOARD_LEN - POST_W - 28} />

      {/* Board: front face carries the stripes, top and end faces give depth */}
      <polygon points={pts(...frontFace)} fill="var(--barrier-face)" />
      <g clipPath="url(#barrier-face)" fill="var(--barrier-stripe)">
        {stripes.map((stripe, i) => (
          <polygon key={i} points={pts(...stripe)} />
        ))}
      </g>

      <polygon
        points={pts(top(0), top(BOARD_LEN), back(top(BOARD_LEN)), back(top(0)))}
        fill="var(--barrier-top)"
      />
      <polygon
        points={pts(
          top(BOARD_LEN),
          back(top(BOARD_LEN)),
          back(bot(BOARD_LEN)),
          bot(BOARD_LEN)
        )}
        fill="var(--barrier-side)"
      />
    </svg>
  );
}

export default function UnderConstructionPage() {
  return (
    <main className="construction">
      <div className="construction__inner">
        <p className="construction__eyebrow">Under Construction</p>

        <Barrier />

        <h1 className="construction__title">Pardon the scaffolding.</h1>

        <p className="construction__body">
          xtchow.com is being rebuilt — new projects, new writing, fewer rough
          edges. Everything will be back shortly.
        </p>
      </div>
    </main>
  );
}
