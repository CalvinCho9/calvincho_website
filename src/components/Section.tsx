import { Component, JSX, onMount } from "solid-js";
import { A } from "@solidjs/router";

/** A page opened from the brain, tinted with its region's color. */
const Section: Component<{
  title: string;
  subtitle?: string;
  color: string;
  children: JSX.Element;
}> = (props) => {
  let heading!: HTMLHeadingElement;

  onMount(() => {
    document.title = `${props.title} · Calvin Cho`;
    window.scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  });

  return (
    <article class="section-page" style={{ "--region": props.color }}>
      <header class="section-banner">
        <div class="container">
          <A href="/" class="back">
            <span aria-hidden="true">←</span> Back to brain
          </A>
          <h1 ref={heading} tabindex="-1">{props.title}</h1>
          {props.subtitle && <p class="section-subtitle">{props.subtitle}</p>}
        </div>
      </header>
      <div class="container section-body">{props.children}</div>
    </article>
  );
};

export default Section;
