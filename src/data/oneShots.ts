import { OneShot } from "@/types/oneShot";

export const oneShots: OneShot[] = [
  {
    slug: "tetris",
    title: "Immersive Tetris",
    tagline:
      "Classic Tetris floating in an endless 3D tunnel of tetromino blocks — SRS rotation with wall kicks, a 7-bag randomizer, bloom postprocessing, and a fully synthesized Web Audio soundtrack.",
    techStack: ["TypeScript", "React", "Three.js", "React Three Fiber", "Zustand", "Vite", "Web Audio API"],
    thumbnail: "/images/one-shots/tetris.png",
    status: "shipped",
    links: {
      live: "https://tetris.xtchow.com",
      github: "https://github.com/xtchow/tetris",
    },
    date: "2026-07-28",
  },
  {
    slug: "plants-vs-zombies",
    title: "Plants vs Zombies",
    techStack: [],
    status: "in-progress",
    links: {},
  },
];
