// Everything visual about the brain lives here: shapes, colors, labels, URLs.
//
// Edges are flat lists of points: start, control, end, control, end, ...
// (quadratic curves). Neighbouring regions share edges, so they always fit.
// Only the left hemisphere is drawn; the right one is its mirror image.

type Point = [number, number];
type Edge = Point[];

const outerTop: Edge = [[392, 56], [318, 4], [245, 56], [146, 52], [112, 136], [22, 160], [20, 267], [6, 276], [-1, 288]];
const outerSide: Edge = [[-1, 288], [-50, 365], [-13, 440], [-42, 510], [-4, 570]];
const outerBottom: Edge = [[-4, 570], [8, 596], [29, 616], [50, 725], [160, 734], [232, 826], [337, 774], [392, 776], [392, 722]];
const midTop: Edge = [[392, 56], [392, 166], [392, 277]];
const midCenter: Edge = [[392, 277], [392, 400], [392, 523]];
const midBottom: Edge = [[392, 523], [392, 622], [392, 722]];
const topToSide: Edge = [[-1, 288], [90, 318], [181, 270]];
const topToCenter: Edge = [[181, 270], [240, 240], [290, 277], [345, 318], [392, 277]];
const sideToCenter: Edge = [[181, 270], [178, 330], [195, 380], [212, 425], [180, 455], [160, 480], [185, 525], [198, 550], [202, 578]];
const sideToBottom: Edge = [[-4, 570], [90, 535], [202, 578]];
const centerToBottom: Edge = [[202, 578], [268, 612], [315, 555], [352, 508], [392, 523]];

const flip = (e: Edge): Edge => [...e].reverse();

const toPath = (...edges: Edge[]) => {
  let d = `M${edges[0][0]}`;
  for (const e of edges) for (let i = 1; i < e.length; i += 2) d += `Q${e[i]} ${e[i + 1]}`;
  return d + "Z";
};

const shapes = {
  top: {
    path: toPath(outerTop, topToSide, topToCenter, flip(midTop)),
    folds: "M229 97C250 62 292 62 306 90S346 122 360 84M371 149q-26 34 0 70M98 236c-22-30-8-62 26-54M228 228q36-30 70 4",
    label: [245, 150] as Point,
  },
  side: {
    path: toPath(outerSide, sideToBottom, flip(sideToCenter), flip(topToSide)),
    folds: "M34 330q28-20 50-2t44 2M20 506q34-24 66-2t62-6",
    label: [84, 402] as Point,
  },
  center: {
    path: toPath(topToCenter, midCenter, flip(centerToBottom), flip(sideToCenter)),
    folds: "M229 322q34-24 66 0t62 4M240 514q26-44 56-6t58-36",
    label: [293, 400] as Point,
  },
  bottom: {
    path: toPath(outerBottom, flip(midBottom), flip(centerToBottom), flip(sideToBottom)),
    folds: "M152 620q40-18 84-2t92-6M46 640c20-26 50-10 44 22M368 634q-28 28 0 52M172 728q40-14 78 0t82 2",
    label: [226, 662] as Point,
  },
};

/** Traced once per hemisphere for the drop shadow. */
export const outline = toPath(outerTop, outerSide, outerBottom, flip(midBottom), flip(midCenter), flip(midTop));

export type Region = {
  href: string;
  label: string;
  caption: string;
  /** Full name for screen readers and page titles. */
  name: string;
  color: string;
  side: "left" | "right";
  shape: keyof typeof shapes;
};

// Left hemisphere in pinks, right hemisphere in blues.
export const regions: Region[] = [
  { href: "/books", label: "Books", caption: "Nothing public yet", name: "Books", color: "#f2a3b0", side: "left", shape: "top" },
  { href: "/papers", label: "Papers", caption: "Nothing public yet", name: "Papers", color: "#f3b79e", side: "left", shape: "side" },
  { href: "/journal", label: "Journal", caption: "Private", name: "Journal", color: "#f8d5cd", side: "left", shape: "center" },
  { href: "/stories", label: "Stories", caption: "Nothing public yet", name: "Stories", color: "#ee8ca8", side: "left", shape: "bottom" },
  { href: "/projects/2lazy4bsi", label: "2lazy4BSI", caption: "BSI data preparation", name: "2lazy4BSI", color: "#aec3f9", side: "right", shape: "top" },
  { href: "/projects/gcamp", label: "GCaMP", caption: "R Shiny", name: "GCaMP Fluorescence Analyzer", color: "#98b1fb", side: "right", shape: "side" },
  { href: "/projects/neuroviz", label: "NeuroViz", caption: "EEG in 3D", name: "NeuroViz", color: "#d9e4fc", side: "right", shape: "center" },
  { href: "/projects/vouch-health", label: "Vouch Health", caption: "NC hospital finder", name: "Vouch Health", color: "#c3d8f3", side: "right", shape: "bottom" },
];

export const MIRROR = "translate(800 0) scale(-1 1)";

export const shapeOf = (r: Region) => {
  const s = shapes[r.shape];
  const mirrored = r.side === "right";
  return {
    path: s.path,
    folds: s.folds,
    transform: mirrored ? MIRROR : undefined,
    x: mirrored ? 800 - s.label[0] : s.label[0],
    y: s.label[1],
  };
};

export const regionFor = (href: string) => regions.find((r) => r.href === href)!;

/** Fixed pages, each built as a real HTML file so direct links return 200. */
export const pages = [
  ...regions.map((r) => ({ href: r.href, title: r.name })),
  { href: "/about", title: "About" },
  { href: "/cv", title: "CV" },
];
