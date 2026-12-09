let ginButton = document.getElementById("gingerButton");

console.log(ginButton.getAttribute("alt"));

const buttons = document.getElementById("cards");
const recipes = document.getElementById("recipes");

const buttonIDs = [...buttons.querySelectorAll("[id]")]
  .map((el) => el.id)
  .filter((id) => id);
console.log(buttonIDs);

const recipeIDs = [...recipes.querySelectorAll("[id]")]
  .map((el) => el.id)
  .filter((id) => id);
console.log(recipeIDs);

for (b of buttonIDs) {
  let button = document.getElementById(b);
  let alt = button.getAttribute("alt");
  console.log(alt);

  button.addEventListener("click", () => peekABoo(alt));
}

for (r of recipeIDs) {
  console.log(r);
  if (r != "default") {
    let rr = document.getElementById(r);
    rr.classList.add("hidden");
  }
}

function peekABoo(alt) {
  for (r of recipeIDs) {
    let rec = document.getElementById(r);
    console.log(`alt: ${alt}, rID: ${r}`);

    if (r == alt) {
      console.log("the same");
      rec.classList.remove("hidden");
    } else {
      console.log("different");
      rec.classList.add("hidden");
    }
  }
}
