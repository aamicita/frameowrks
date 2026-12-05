const loadButton = document.getElementById("load-button");
const extraChallenge = document.getElementById("extra-challenge");
const statusMessage = document.getElementById("status");
const userList = document.getElementById("user-list");
const userCount = document.getElementById("user-count");

function obtenerUsuarios(includeChallenge) {
  const delay = includeChallenge ? 4000 : 2000;
  const names = includeChallenge
    ? ["Ana", "Luis", "María", "Carlos"]
    : ["Ana", "Luis", "María"];

  return new Promise((resolve) => {
    window.setTimeout(() => resolve(names), delay);
  });
}

async function cargarUsuarios() {
  loadButton.disabled = true;
  loadButton.textContent = "Cargando...";
  statusMessage.textContent = "Cargando usuarios...";
  userCount.textContent = "Solicitud en curso";
  userList.replaceChildren();

  const users = await obtenerUsuarios(extraChallenge.checked);
  const cards = users.map((name) => {
    const card = document.createElement("article");
    card.className = "user-card";
    card.textContent = name;
    return card;
  });

  userList.replaceChildren(...cards);
  userCount.textContent = `${users.length} ${users.length === 1 ? "usuario" : "usuarios"}`;
  statusMessage.textContent = "¡Listo!";
  loadButton.disabled = false;
  loadButton.textContent = "Cargar de nuevo";
}

loadButton.addEventListener("click", cargarUsuarios);
