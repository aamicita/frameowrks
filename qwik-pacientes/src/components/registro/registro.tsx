import { component$, useStyles$ } from "@builder.io/qwik";
import estilos from "./registro.css?inline";
import { usePacientes } from "./logica";

const tiposSangre = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default component$(() => {
  useStyles$(estilos);
  const { estado, registrar, editar, eliminar, limpiar } = usePacientes();

  return (
    <main class="pagina">
      <section class="caja">
        <p class="etiqueta">Taller práctico de Qwik</p>
        <h1>Registro de pacientes</h1>
        <p class="nota">Ejemplo educativo: los registros permanecen en este navegador.</p>

        <form preventdefault:submit onSubmit$={registrar}>
          <label for="nombre">Nombre</label>
          <input
            id="nombre"
            placeholder="Nombre completo"
            value={estado.nombre}
            onInput$={(_, el) => (estado.nombre = el.value)}
            required
          />
          <label for="cedula">Cédula</label>
          <input
            id="cedula"
            inputMode="numeric"
            maxLength={10}
            placeholder="10 dígitos"
            value={estado.cedula}
            onInput$={(_, el) => {
              el.value = el.value.replace(/\D/g, "").slice(0, 10);
              estado.cedula = el.value;
            }}
            required
          />
          <label for="telefono">Teléfono</label>
          <input
            id="telefono"
            inputMode="numeric"
            maxLength={10}
            placeholder="10 dígitos"
            value={estado.telefono}
            onInput$={(_, el) => {
              el.value = el.value.replace(/\D/g, "").slice(0, 10);
              estado.telefono = el.value;
            }}
            required
          />
          <label for="sangre">Tipo de sangre</label>
          <select
            id="sangre"
            value={estado.sangre}
            onChange$={(_, el) => (estado.sangre = el.value)}
            required
          >
            <option value="">Selecciona un tipo</option>
            {tiposSangre.map((tipo) => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>

          <div class="botones">
            <button type="submit">{estado.editando >= 0 ? "Actualizar" : "Registrar"}</button>
            {estado.editando >= 0 && (
              <button type="button" class="cancelar" onClick$={limpiar}>Cancelar</button>
            )}
          </div>
        </form>

        {estado.error && <p class="error" role="alert">{estado.error}</p>}

        <h2>Pacientes registrados ({estado.pacientes.length})</h2>
        {estado.pacientes.length === 0 ? (
          <p class="nota">Aún no hay registros.</p>
        ) : (
          <ul>
            {estado.pacientes.map((paciente, indice) => (
              <li key={`${paciente.cedula}-${indice}`}>
                <div>
                  <strong>{paciente.nombre}</strong>
                  <p>Cédula: {paciente.cedula} · Teléfono: {paciente.telefono} · Sangre: {paciente.sangre}</p>
                </div>
                <div class="acciones">
                  <button type="button" class="mini" onClick$={() => editar(indice)}>Editar</button>
                  <button type="button" class="mini rojo" onClick$={() => eliminar(indice)}>Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
});
