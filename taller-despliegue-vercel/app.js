const form = document.getElementById("idea-form");
const titleInput = document.getElementById("idea-title");
const messageInput = document.getElementById("idea-message");
const formStatus = document.getElementById("form-status");
const ideaList = document.getElementById("idea-list");
const ideaCount = document.getElementById("idea-count");
const emptyState = document.getElementById("empty-state");

let ideas = [];

function renderIdeas() {
  const cards = ideas.map((idea) => {
    const card = document.createElement("article");
    card.className = "idea-card";

    const title = document.createElement("h3");
    title.textContent = idea.title;
    const message = document.createElement("p");
    message.textContent = idea.message;

    card.append(title, message);
    return card;
  });

  ideaList.replaceChildren(...cards);
  emptyState.hidden = ideas.length > 0;
  ideaCount.textContent = `${ideas.length} ${ideas.length === 1 ? "idea" : "ideas"}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const message = messageInput.value.trim();

  if (!title || !message) {
    formStatus.textContent = "Completa el título y el mensaje antes de publicar.";
    return;
  }

  ideas = [{ title, message }, ...ideas];
  renderIdeas();
  form.reset();
  formStatus.textContent = "Idea publicada en este muro.";
  titleInput.focus();
});

renderIdeas();
