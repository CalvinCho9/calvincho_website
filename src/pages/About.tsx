import { Component, onMount } from "solid-js";
import { A } from "@solidjs/router";

const About: Component = () => {
  onMount(() => {
    document.title = "About · Calvin Cho";
    window.scrollTo(0, 0);
  });

  return (
    <div class="container page about">
      <img src="/profile.jpg" alt="Calvin Cho" class="about-photo" />
      <div>
        <h1>Calvin Cho</h1>
        <p>
          I'm a postbaccalaureate research fellow (IRTA) at the National Institutes of Health.
          I studied Biology and Computer Science at Duke University (Class of 2026), and I'm
          broadly interested in the intersection of neuroscience, AI, and health systems.
        </p>
        <p>
          My research has spanned automated fluorescence imaging pipelines, machine learning for
          multi-omics analysis, pharmaceutical R&amp;D, and health policy. I'm also a working group
          member of NASA GeneLab's AI/ML Analysis group.
        </p>
        <p>
          I'm interested in building tools that close the gap between biological complexity and
          clinical decision-making. My <A href="/cv">CV</A> has the details.
        </p>
      </div>
    </div>
  );
};

export default About;
