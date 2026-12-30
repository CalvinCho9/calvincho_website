import { Component, For } from "solid-js";
import Section from "../components/Section";
import { regionFor } from "../data/brain";
import { Project } from "../data/projects";
import { prefersReducedMotion } from "../zoom";

const videoUrl = (id: string) =>
  `https://www.youtube.com/embed/${id}?playsinline=1&modestbranding=1` +
  (prefersReducedMotion() ? "" : `&autoplay=1&mute=1&loop=1&playlist=${id}`);

const ProjectPage: Component<{ project: Project }> = (props) => {
  const p = props.project;
  return (
    <Section title={p.title} subtitle={p.subtitle} color={regionFor(`/projects/${p.slug}`).color}>
      <div class="project-media">
        {p.media.type === "youtube" ? (
          <iframe
            src={videoUrl(p.media.id)}
            title={`${p.title} demo`}
            allow="autoplay; encrypted-media; fullscreen"
          />
        ) : (
          <img src={p.media.src} alt={p.media.alt} />
        )}
      </div>
      <p class="project-desc">{p.desc}</p>
      <ul class="tags" aria-label="Topics and tools">
        <For each={p.tags}>{(t) => <li>{t}</li>}</For>
      </ul>
      <div class="project-links">
        <For each={p.links}>
          {(l) => <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>}
        </For>
      </div>
    </Section>
  );
};

export default ProjectPage;
