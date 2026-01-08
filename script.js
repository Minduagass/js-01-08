const recipesWrapper = document.getElementById("recipes");

const buildScreen = async () => {
  const response = await fetch(
    "https://695e1dc32556fd22f6775d03.mockapi.io/recipes"
  );

  const recipes = await response.json();

  recipes.forEach((r) => {
    const card = document.createElement("a");
    card.classList.add("card");
    const link = `./recipe/index.html?id=${r.id}`;
    card.href = link;

    const title = document.createElement("h1");
    title.innerText = r.title;

    const description = document.createElement("h4");
    description.innerText = `Aprašymas: ${r.description}`;

    const instructions = document.createElement("h4");
    instructions.innerText = `Paruošimo būdas: ${r.instructions}`;

    const ingredients = document.createElement("h4");
    ingredients.innerText = `Ingredientai: ${r.ingredients}`;

    const image = document.createElement("img");
    image.src = r.recipe_img;

    card.append(title, description, instructions, ingredients, image);
    recipesWrapper.append(card);
  });
};

buildScreen();
