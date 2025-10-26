// DOM Elements
let inputText = document.getElementById("input");
let addButton = document.getElementById("add-btn");
let todoContainer = document.getElementById("todo-container");

// Fonction pour ajouter les Todos
function addTodo() {
  if (inputText.value.trim() !== "") {
    // Création du container de la tâche
    let todoDiv = document.createElement("div");
    todoDiv.classList.add(
      "flex",
      "justify-between",
      "items-center",
      "px-4",
      "py-2",
      "bg-orange-200",
      "rounded-md",
      "my-2",
      "font-bold",
      "text-black",
      "shadow-md",
      "gap-2"
    );

    // Texte de la tâche
    let textSpan = document.createElement("span");
    textSpan.innerText = inputText.value;

    // Bouton poubelle
    let deleteButton = document.createElement("button");
    deleteButton.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="red" class="size-6">
        <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd" />
     </svg>

    `;
    deleteButton.classList.add("pr-4");

    // Supprimer la tâche au clic
    deleteButton.addEventListener("click", function () {
      todoDiv.remove();
    });

    // Ajouter texte + bouton au container
    todoDiv.appendChild(textSpan);
    todoDiv.appendChild(deleteButton);

    // Ajouter la tâche au container principal
    todoContainer.appendChild(todoDiv);

    // Réinitialiser l'input
    inputText.value = "";
  } else {
    console.log("Veuillez entrer une tâche !");
  }
}

// Ajouter au clic
addButton.addEventListener("click", addTodo);

// Ajouter au Enter
inputText.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});
