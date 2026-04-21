function getChefs() {
  return JSON.parse(localStorage.getItem("chefs")) || [];
}

function setChefs(data) {
  localStorage.setItem("chefs", JSON.stringify(data));
}

function getRecipes() {
  return JSON.parse(localStorage.getItem("recipes")) || [];
}

function setRecipes(data) {
  localStorage.setItem("recipes", JSON.stringify(data));
}

function init() {
  loadChefs();
  renderChefs();
  renderRecipes();
}

function addChef() {
  const input = document.getElementById("chefName");
  const name = input.value.trim();

  if (!name) return;

  const chefs = getChefs();

  chefs.push({
    id: Date.now(),
    name
  });

  setChefs(chefs);
  input.value = "";

  loadChefs();
  renderChefs();
}

function loadChefs() {
  const select = document.getElementById("chef");
  select.innerHTML = '<option value="">Select Chef</option>';

  getChefs().forEach(c => {
    const option = document.createElement("option");
    option.value = c.id;
    option.textContent = c.name;
    select.appendChild(option);
  });
}

function renderChefs() {
  const box = document.getElementById("chefList");
  if (!box) return;

  box.innerHTML = "";

  getChefs().forEach(c => {
    const div = document.createElement("div");
    div.textContent = c.name;
    box.appendChild(div);
  });
}

function saveRecipe() {
  const id = document.getElementById("id").value;
  const title = document.getElementById("title").value.trim();
  const chefId = document.getElementById("chef").value;
  const ingredients = document.getElementById("ingredients").value.trim();
  const steps = document.getElementById("steps").value.trim();

  if (!title || !chefId) {
    alert("Fill title and chef");
    return;
  }

  let recipes = getRecipes();

  if (id) {
    recipes = recipes.map(r =>
      r.id == id ? { id: Number(id), title, chefId, ingredients, steps } : r
    );
  } else {
    recipes.push({
      id: Date.now(),
      title,
      chefId,
      ingredients,
      steps
    });
  }

  setRecipes(recipes);
  clearForm();
  renderRecipes();
}

function renderRecipes() {
  const container = document.getElementById("recipes");
  container.innerHTML = "";

  const chefs = getChefs();

  getRecipes().forEach(r => {
    const chef = chefs.find(c => c.id == r.chefId);

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${r.title}</h3>
      <p><strong>Chef:</strong> ${chef ? chef.name : "Unknown"}</p>
      <p>${r.ingredients}</p>
      <p>${r.steps}</p>
      <button onclick="editRecipe(${r.id})">Edit</button>
      <button onclick="deleteRecipe(${r.id})">Delete</button>
    `;

    container.appendChild(div);
  });
}

function editRecipe(id) {
  const r = getRecipes().find(r => r.id == id);

  document.getElementById("id").value = r.id;
  document.getElementById("title").value = r.title;
  document.getElementById("chef").value = r.chefId;
  document.getElementById("ingredients").value = r.ingredients;
  document.getElementById("steps").value = r.steps;
}

function deleteRecipe(id) {
  const filtered = getRecipes().filter(r => r.id != id);
  setRecipes(filtered);
  renderRecipes();
}

function clearForm() {
  document.getElementById("id").value = "";
  document.getElementById("title").value = "";
  document.getElementById("chef").value = "";
  document.getElementById("ingredients").value = "";
  document.getElementById("steps").value = "";
}

init();