import { Component, onMount } from "solid-js";
import Brain from "../components/Brain";

const Home: Component = () => {
  onMount(() => {
    document.title = "Calvin Cho";
    window.scrollTo(0, 0);
  });

  return (
    <div class="home">
      <h1 class="sr-only">Calvin's brain</h1>
      <div class="hemispheres">
        <p><strong>Reading and writing</strong>Mostly private</p>
        <p><strong>Projects</strong>Open to visitors</p>
      </div>
      <Brain />
      <p class="hint">Pick a region to go inside.</p>
    </div>
  );
};

export default Home;
