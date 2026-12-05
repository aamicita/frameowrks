const priorityClasses = {
  Alta: "high",
  Media: "medium",
  Baja: "low",
};

export class TaskCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set taskData(task) {
    this.task = { ...task };
    this.render();
  }

  render() {
    if (!this.task) return;

    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; }
      .card { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem; border: 1px solid #e0e6f0; border-radius: 12px; background: #fff; }
      .details { min-width: 0; display: grid; gap: 0.45rem; }
      .title { overflow-wrap: anywhere; font-weight: 650; }
      .completed .title { color: #64708a; text-decoration: line-through; }
      .priority { width: fit-content; padding: 0.2rem 0.55rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; }
      .high { color: #8b2635; background: #fde8eb; }
      .medium { color: #76500a; background: #fff2cc; }
      .low { color: #205b40; background: #dcf4e7; }
      .actions { display: flex; flex: 0 0 auto; gap: 0.4rem; }
      button { min-width: 2.5rem; min-height: 2.5rem; padding: 0.45rem 0.65rem; border: 1px solid #cbd4e4; border-radius: 8px; color: #263650; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }
      button:hover { background: #f1f4fa; }
      .delete { color: #8b2635; }
      :focus-visible { outline: 3px solid #f4b740; outline-offset: 2px; }
      @media (max-width: 420px) { .card { align-items: flex-start; flex-direction: column; } }
    `;

    const card = document.createElement("article");
    card.className = `card${this.task.completed ? " completed" : ""}`;

    const details = document.createElement("div");
    details.className = "details";
    const title = document.createElement("span");
    title.className = "title";
    title.textContent = this.task.title;
    const priority = document.createElement("span");
    priority.className = `priority ${priorityClasses[this.task.priority]}`;
    priority.textContent = `Prioridad ${this.task.priority.toLowerCase()}`;
    details.append(title, priority);

    const actions = document.createElement("div");
    actions.className = "actions";
    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.textContent = this.task.completed ? "Deshacer" : "Completar";
    completeButton.setAttribute(
      "aria-label",
      `${this.task.completed ? "Reabrir" : "Completar"}: ${this.task.title}`,
    );
    completeButton.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("task-toggle", {
          detail: { id: this.task.id },
          bubbles: true,
          composed: true,
        }),
      );
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Eliminar";
    deleteButton.setAttribute("aria-label", `Eliminar: ${this.task.title}`);
    deleteButton.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("task-delete", {
          detail: { id: this.task.id },
          bubbles: true,
          composed: true,
        }),
      );
    });

    actions.append(completeButton, deleteButton);
    card.append(details, actions);
    this.shadowRoot.replaceChildren(style, card);
  }
}

customElements.define("task-card", TaskCard);
