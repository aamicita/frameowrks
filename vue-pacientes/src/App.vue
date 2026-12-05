<script setup>
import { onMounted, reactive, ref } from 'vue'

const tiposSangre = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const pacientes = ref([])
const editando = ref(null)
const error = ref('')
const formulario = reactive({ nombre: '', cedula: '', telefono: '', sangre: '' })

onMounted(() => {
  try {
    const guardados = localStorage.getItem('vue-pacientes')
    if (guardados) {
      const datos = JSON.parse(guardados)
      if (!Array.isArray(datos)) throw new Error('El formato guardado no es una lista.')
      pacientes.value = datos
    }
  } catch {
    error.value = 'No se pudieron leer los pacientes guardados en este navegador.'
  }
})

function limpiar() {
  Object.assign(formulario, { nombre: '', cedula: '', telefono: '', sangre: '' })
  editando.value = null
  error.value = ''
}

function guardarEnNavegador() {
  try {
    localStorage.setItem('vue-pacientes', JSON.stringify(pacientes.value))
    return true
  } catch {
    error.value = 'No se pudieron guardar los cambios en el navegador.'
    return false
  }
}

function registrar() {
  error.value = ''
  if (!formulario.nombre.trim() || !/^\d{10}$/.test(formulario.cedula) ||
      !/^\d{10}$/.test(formulario.telefono) || !formulario.sangre) {
    error.value = 'Completa todos los campos; cédula y teléfono deben tener 10 dígitos.'
    return
  }

  const paciente = {
    id: editando.value ?? Date.now(),
    nombre: formulario.nombre.trim(),
    cedula: formulario.cedula,
    telefono: formulario.telefono,
    sangre: formulario.sangre,
  }

  if (editando.value === null) pacientes.value.push(paciente)
  else pacientes.value[pacientes.value.findIndex((item) => item.id === editando.value)] = paciente

  if (guardarEnNavegador()) limpiar()
}

function editar(paciente) {
  Object.assign(formulario, {
    nombre: paciente.nombre,
    cedula: paciente.cedula,
    telefono: paciente.telefono,
    sangre: paciente.sangre,
  })
  editando.value = paciente.id
  error.value = ''
}

function eliminar(id) {
  pacientes.value = pacientes.value.filter((paciente) => paciente.id !== id)
  guardarEnNavegador()
  if (editando.value === id) limpiar()
}
</script>

<template>
  <main class="pagina">
    <header>
      <p class="etiqueta">Taller práctico de Vue</p>
      <h1>Registro de pacientes</h1>
      <p>Ejemplo educativo: los datos se guardan únicamente en este navegador.</p>
    </header>

    <section class="panel">
      <h2>{{ editando === null ? 'Registrar paciente' : 'Actualizar paciente' }}</h2>
      <form @submit.prevent="registrar">
        <label for="nombre">Nombre</label>
        <input id="nombre" v-model.trim="formulario.nombre" autocomplete="name" required />
        <label for="cedula">Cédula</label>
        <input id="cedula" v-model="formulario.cedula" inputmode="numeric" maxlength="10" placeholder="10 dígitos" required />
        <label for="telefono">Teléfono</label>
        <input id="telefono" v-model="formulario.telefono" inputmode="numeric" maxlength="10" placeholder="10 dígitos" required />
        <label for="sangre">Tipo de sangre</label>
        <select id="sangre" v-model="formulario.sangre" required>
          <option value="" disabled>Selecciona un tipo</option>
          <option v-for="tipo in tiposSangre" :key="tipo" :value="tipo">{{ tipo }}</option>
        </select>
        <div class="acciones-formulario">
          <button type="submit">{{ editando === null ? 'Registrar' : 'Actualizar' }}</button>
          <button v-if="editando !== null" type="button" class="secundario" @click="limpiar">Cancelar</button>
        </div>
      </form>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
    </section>

    <section class="panel">
      <h2>Pacientes registrados <span class="contador">{{ pacientes.length }}</span></h2>
      <p v-if="pacientes.length === 0" class="vacio">Aún no hay registros.</p>
      <ul v-else class="lista">
        <li v-for="paciente in pacientes" :key="paciente.id">
          <div>
            <strong>{{ paciente.nombre }}</strong>
            <p>Cédula: {{ paciente.cedula }} · Teléfono: {{ paciente.telefono }} · Sangre: {{ paciente.sangre }}</p>
          </div>
          <div class="acciones">
            <button type="button" class="secundario" @click="editar(paciente)">Editar</button>
            <button type="button" class="peligro" @click="eliminar(paciente.id)">Eliminar</button>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>
