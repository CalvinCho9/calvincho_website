import { Component } from "solid-js";
import Section from "../components/Section";
import { regionFor } from "../data/brain";

const messages = {
  "/books": "Nothing published yet. When I finish a book worth talking about, it'll show up here.",
  "/papers": "Nothing published yet. Papers I've read and have thoughts on will show up here.",
  "/stories": "Nothing published yet. Stories will show up here when they're ready to be read.",
  "/journal": "This part of my brain is private. Everything else is fair game.",
};

/** What visitors see in the left hemisphere. */
const Writing: Component<{ href: keyof typeof messages }> = (props) => {
  const region = regionFor(props.href);
  return (
    <Section title={region.name} color={region.color}>
      <p class="empty">{messages[props.href]}</p>
    </Section>
  );
};

export default Writing;
