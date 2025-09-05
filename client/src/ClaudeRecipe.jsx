import React from "react";
import ReactMarkdown from "react-markdown";

export default function ClaudeRecipe(props) {
  return (
    <section>
      <article className="suggested-recipe-container" aria-live="polite">
        <ReactMarkdown>{props.recipeMarkdown}</ReactMarkdown>
      </article>
    </section>
  );
}
