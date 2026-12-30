export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
  desc: string;
  links: { label: string; href: string }[];
  media: { type: "img"; src: string; alt: string } | { type: "youtube"; id: string };
};

export const projects: Project[] = [
  {
    slug: "2lazy4bsi",
    title: "2lazy4BSI",
    subtitle: "BSI data preparation",
    tags: ["TypeScript", "React", "SheetJS", "Data engineering"],
    desc:
      "Biospecimen datasets arrive as sprawling spreadsheets: merged headers, section rows, extra " +
      "tabs, and columns that move around between files. 2lazy4BSI inventories them automatically. " +
      "It matches fields by meaning rather than position, strips identifying columns the moment a " +
      "file is read, maps anatomical sites to a controlled vocabulary, and writes a clean CSV ready " +
      "to import into BSI. Anything ambiguous is flagged by source row instead of guessed.",
    links: [
      { label: "Open tool", href: "https://calvincho9.github.io/2lazy4bsi/" },
      { label: "GitHub", href: "https://github.com/CalvinCho9/2lazy4bsi" },
    ],
    media: {
      type: "img",
      src: "/projects/2lazy4bsi.jpg",
      alt: "2lazy4BSI workflow picker for Frederick and Endoscopy specimen data",
    },
  },
  {
    slug: "vouch-health",
    title: "Vouch Health",
    subtitle: "NC hospital finder",
    tags: ["Full-stack", "Healthcare", "Maps"],
    desc:
      "A web app that helps patients find hospitals across North Carolina by ZIP code and insurer, " +
      "mapping 126 facilities and flagging Critical Access Hospitals that serve rural communities. " +
      "Built to make hospital access and coverage information legible to patients navigating the system.",
    links: [
      { label: "Live site", href: "https://vouchhealth.org" },
      { label: "GitHub", href: "https://github.com/CalvinCho9/vouchhealth" },
    ],
    media: {
      type: "img",
      src: "/projects/vouchhealth.jpg",
      alt: "Vouch Health map of North Carolina hospitals with a searchable list",
    },
  },
  {
    slug: "neuroviz",
    title: "NeuroViz",
    subtitle: "EEG in 3D",
    tags: ["Neuroscience", "Visualization"],
    desc:
      "A real-time 3D mapping tool for 64-channel EEG data, allowing for dynamic visualization of " +
      "brain activity across different functional regions.",
    links: [
      { label: "Live demo", href: "https://calvincho9.github.io/neuroviz/" },
      { label: "GitHub", href: "https://github.com/CalvinCho9/neuroviz" },
    ],
    media: { type: "youtube", id: "sjrI1Nkojn4" },
  },
  {
    slug: "gcamp",
    title: "GCaMP Fluorescence Analyzer",
    subtitle: "R Shiny",
    tags: ["Neuroscience", "Imaging", "R"],
    desc:
      "An interactive R Shiny app for analyzing GCaMP fluorescence signals in microscopy images. " +
      "Upload a time-series image stack and the tool quantifies ΔF/F₀ (the change in " +
      "calcium-dependent fluorescence over baseline) across regions of interest, enabling " +
      "real-time visualization of neuronal activity patterns.",
    links: [
      { label: "Live demo", href: "https://calvincho.shinyapps.io/gcamp-analysis-in-r/" },
      { label: "GitHub", href: "https://github.com/CalvinCho9/gcamp-analysis-in-R" },
    ],
    media: {
      type: "img",
      src: "/gcamp.png",
      alt: "GCaMP Fluorescence Analyzer upload and analysis controls",
    },
  },
];
