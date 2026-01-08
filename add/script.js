const titleInput = document.getElementById("recipe-title");
const descriptionInput = document.getElementById("recipe-description");
const instructionsInput = document.getElementById("recipe-instructions");
const ingredientsInput = document.getElementById("recipe-ingredients");
const recipeImgInput = document.getElementById("recipe-img");
const addButton = document.getElementById("add-btn");
const message = document.getElementById("msg");

addButton.addEventListener("click", async () => {
  if (
    !titleInput.value ||
    !descriptionInput.value ||
    !instructionsInput.value ||
    !ingredientsInput.value ||
    !recipeImgInput.value
  ) {
    message.innerText = "Privaloma užpildyti visus laukus!";
    message.style.color = "red";
    return;
  }

  const recipe = {
    title: titleInput.value,
    description: descriptionInput.value,
    instructions: instructionsInput.value,
    ingredients: ingredientsInput.value,
    recipe_img: recipeImgInput.value,
  };

  const response = await fetch(
    `https://695e1dc32556fd22f6775d03.mockapi.io/recipes`,
    {
      method: "POST",
      body: JSON.stringify(recipe),
      headers: { "Content-Type": "application/json" },
    }
  );

  const recipeRespond = await response.json();

  if (recipeRespond) {
    message.innerText = "Receptas sėkmingai pridėtas!";
    message.style.color = "green";

    setTimeout(() => {
      window.location.replace("../index.html");
    }, 3000);
  }
});
