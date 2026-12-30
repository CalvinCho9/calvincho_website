import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import solidPlugin from "vite-plugin-solid";
import { pages } from "./src/data/brain";

// GitHub Pages serves /books from books.html, so giving every fixed page its
// own file makes direct links and refreshes work without the 404 redirect.
const staticPages = (): Plugin => {
  let outDir = "dist";
  return {
    name: "static-pages",
    apply: "build",
    configResolved: (c) => void (outDir = c.build.outDir),
    closeBundle() {
      const html = readFileSync(join(outDir, "index.html"), "utf8");
      for (const { href, title } of pages) {
        const file = join(outDir, `${href}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html.replace(/<title>.*?<\/title>/, `<title>${title} · Calvin Cho</title>`));
      }
    },
  };
};

export default defineConfig({
  plugins: [solidPlugin(), staticPages()],
  base: "/",
  build: {
    target: "esnext",
  },
});
