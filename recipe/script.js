const recipeWrapper = document.getElementById("recipe");
const deleteBtn = document.getElementById("delete-btn");
const message = document.getElementById("msg");

const url = new URL(window.location.href);
const id = url.searchParams.get("id");

const buildScreen = async () => {
  const response = await fetch(
    `https://695e1dc32556fd22f6775d03.mockapi.io/recipes/${id}`
  );

  const recipe = await response.json();

  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("h1");
  title.innerText = recipe.title;

  const description = document.createElement("h4");
  description.innerText = `Aprašymas: ${recipe.description}`;

  const instructions = document.createElement("h4");
  instructions.innerText = `Paruošimo būdas: ${recipe.instructions}`;

  const ingredients = document.createElement("h4");
  ingredients.innerText = `Ingredientai: ${recipe.ingredients}`;

  const image = document.createElement("img");
  image.src = recipe.recipe_img;

  card.append(title, description, instructions, ingredients, image);
  recipeWrapper.append(card);
  recipeWrapper.append(deleteBtn);
  recipeWrapper.append(message);
};

buildScreen();

deleteBtn.addEventListener("click", async () => {
  const response = await fetch(
    `https://695e1dc32556fd22f6775d03.mockapi.io/recipes/${id}`,
    {
      method: "DELETE",
    }
  );

  const recipe = await response.json();

  if (recipe) {
    message.innerText = "Receptas sėkmingai ištrintas!";
    message.style.color = "red";

    setTimeout(() => {
      window.location.replace("../index.html");
    }, 3000);
  }
});
