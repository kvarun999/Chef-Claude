import React, { useEffect, useRef, useState } from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsList from "./IngredientsList";
import { getRecipeFromMistral } from "../src/ai";
import ReactLoading from "react-loading";
import Loading from "./Loading";

export default function Main() {
  const [ingredients, setIngredients] = useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);
  const [recipeShown, setRecipeShown] = useState(false);
  const [error, setError] = useState("");
  const [recipeMarkdown, setRecipeMarkdown] = useState("");
  const [loading, setLoading] = useState(false);
  const recipeSection = useRef(null);

  useEffect(() => {
    if (recipeMarkdown != null && recipeSection.current != null) {
      recipeSection.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipeMarkdown]);

  async function getRecipe() {
    setLoading(true);
    try {
      const aiText = await getRecipeFromMistral(ingredients);
      setRecipeMarkdown((prev) => aiText + prev); // Replace with new recipe
      setRecipeShown(true);
    } catch (error) {
      console.log("error fetching the recipe: ", error);
      setError("failed to fetch recipe. Please try again");
    } finally {
      setLoading(false);
    }
  }

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  function removeIngredient(targetIngredient) {
    setIngredients(
      ingredients.filter((ingredient) => ingredient !== targetIngredient)
    );
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
          required
          onInvalid={(e) =>
            e.target.setCustomValidity("Please enter an Ingredient!")
          }
          onInput={(e) => e.target.setCustomValidity("")}
        />
        <button>Add ingredient</button>
      </form>

      {error && <div className="error">{error}</div>}

      {ingredients.length > 0 && (
        <IngredientsList
          ref={recipeSection}
          getRecipe={getRecipe}
          ingredients={ingredients}
          removeIngredient={removeIngredient}
        />
      )}

      {/*<ReactLoading type="spinningBubbles" color="#333" height={64} width={64} />*/}

      {loading && <Loading />}

      {!loading && recipeShown && (
        <ClaudeRecipe recipeMarkdown={recipeMarkdown} />
      )}
    </main>
  );
}
