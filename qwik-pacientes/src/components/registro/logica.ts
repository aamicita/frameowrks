import { $, useStore, useVisibleTask$ } from "@builder.io/qwik";

export interface Paciente {
  nombre: string;
  cedula: string;
  telefono: string;
  sangre: string;
}

export const usePacientes = () => {
  const estado = useStore({
    nombre: "",
    cedula: "",
    telefono: "",
    sangre: "",
    error: "",
    editando: -1,
    pacientes: [] as Paciente[],
  });

  useVisibleTask$(() => {
    try {
      const guardado = localStorage.getItem("qwik-pacientes");
      if (guardado) {
        const datos: unknown = JSON.parse(guardado);
        if (!Array.isArray(datos)) throw new Error("El formato guardado no es una lista.");
        estado.pacientes = datos as Paciente[];
      }
    } catch {
      estado.error = "No se pudieron leer los pacientes guardados en este navegador.";
    }
  }, { strategy: "document-ready" });

  const limpiar = $(() => {
    estado.nombre = "";
    estado.cedula = "";
    estado.telefono = "";
    estado.sangre = "";
    estado.error = "";
    estado.editando = -1;
  });

  const registrar = $(() => {
    if (
      !estado.nombre.trim() ||
      !/^\d{10}$/.test(estado.cedula) ||
      !/^\d{10}$/.test(estado.telefono) ||
      !estado.sangre
    ) {
      estado.error = "Completa todos los campos; cédula y teléfono deben tener 10 dígitos.";
      return;
    }

    const paciente: Paciente = {
      nombre: estado.nombre.trim(),
      cedula: estado.cedula,
      telefono: estado.telefono,
      sangre: estado.sangre,
    };

    if (estado.editando >= 0) estado.pacientes[estado.editando] = paciente;
    else estado.pacientes.push(paciente);

    try {
      localStorage.setItem("qwik-pacientes", JSON.stringify(estado.pacientes));
      limpiar();
    } catch {
      estado.error = "No se pudieron guardar los cambios en el navegador.";
    }
  });

  const editar = $((indice: number) => {
    const paciente = estado.pacientes[indice];
    if (!paciente) return;
    estado.nombre = paciente.nombre;
    estado.cedula = paciente.cedula;
    estado.telefono = paciente.telefono;
    estado.sangre = paciente.sangre;
    estado.error = "";
    estado.editando = indice;
  });

  const eliminar = $((indice: number) => {
    estado.pacientes.splice(indice, 1);
    try {
      localStorage.setItem("qwik-pacientes", JSON.stringify(estado.pacientes));
      limpiar();
    } catch {
      estado.error = "No se pudieron guardar los cambios en el navegador.";
    }
  });

  return { estado, registrar, editar, eliminar, limpiar };
};
