import { Component, JSX, Show } from "solid-js";
import { A } from "@solidjs/router";
import { wash } from "./zoom";

const App: Component<{ children?: JSX.Element }> = (props) => (
  <div class="site">
    <header class="site-header">
      <A href="/" class="brand" end>Calvin's brain</A>
      <nav class="site-nav" aria-label="Main">
        <A href="/about">About</A>
        <A href="/cv">CV</A>
      </nav>
    </header>

    <main class="main">{props.children}</main>

    <footer class="site-footer">
      <a href="https://github.com/CalvinCho9" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/calvinhlcho/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="mailto:calvincho23@gmail.com">Email</a>
    </footer>

    <Show when={wash()}>
      {(w) => (
        <div
          class="wash"
          classList={{ leaving: w().leaving }}
          style={{ background: w().color, "--x": `${w().x}px`, "--y": `${w().y}px` }}
        />
      )}
    </Show>
  </div>
);

export default App;
