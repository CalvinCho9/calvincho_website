import { For } from "solid-js";
import { render } from "solid-js/web";
import { Router, Route } from "@solidjs/router";
import App from "./App";
import Home from "./pages/Home";
import About from "./pages/About";
import CV from "./pages/CV";
import ProjectPage from "./pages/ProjectPage";
import Writing from "./pages/Writing";
import NotFound from "./pages/NotFound";
import { projects } from "./data/projects";
import "@fontsource-variable/ibm-plex-sans";
import "./styles.css";

render(
  () => (
    <Router root={App}>
      <Route path="/" component={Home} />
      <Route path="/books" component={() => <Writing href="/books" />} />
      <Route path="/papers" component={() => <Writing href="/papers" />} />
      <Route path="/journal" component={() => <Writing href="/journal" />} />
      <Route path="/stories" component={() => <Writing href="/stories" />} />
      <For each={projects}>
        {(p) => <Route path={`/projects/${p.slug}`} component={() => <ProjectPage project={p} />} />}
      </For>
      <Route path="/about" component={About} />
      <Route path="/cv" component={CV} />
      <Route path="*" component={NotFound} />
    </Router>
  ),
  document.getElementById("root")!
);
