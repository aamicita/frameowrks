export class TaskForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const titleInput = this.shadowRoot.querySelector("#title");
      const priorityInput = this.shadowRoot.querySelector("#priority");

      this.dispatchEvent(
        new CustomEvent("task-created", {
          detail: {
            title: titleInput.value,
            priority: priorityInput.value,
          },
          bubbles: true,
          composed: true,
        }),
      );

      titleInput.value = "";
      titleInput.focus();
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        form { display: grid; gap: 0.9rem; margin-top: 1.1rem; }
        label { display: grid; gap: 0.4rem; color: #34415a; font-size: 0.875rem; font-weight: 650; }
        input, select, button { width: 100%; min-height: 2.8rem; border-radius: 8px; font: inherit; }
        input, select { padding: 0.65rem 0.75rem; border: 1px solid #cbd4e4; background: #fff; color: #172033; }
        button { padding: 0.65rem 0.9rem; border: 0; color: white; background: #3156d3; font-weight: 700; cursor: pointer; }
        button:hover { background: #243e9b; }
        :focus-visible { outline: 3px solid #f4b740; outline-offset: 2px; }
      </style>
      <form>
        <label for="title">Descripción
          <input id="title" name="title" type="text" maxlength="120"
            placeholder="Ej. Preparar la presentación" required />
        </label>
        <label for="priority">Prioridad
          <select id="priority" name="priority">
            <option value="Baja">Baja</option>
            <option value="Media" selected>Media</option>
            <option value="Alta">Alta</option>
          </select>
        </label>
        <button type="submit">Agregar tarea</button>
      </form>
    `;
  }
}

customElements.define("task-form", TaskForm);
