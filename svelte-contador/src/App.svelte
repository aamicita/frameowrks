<script>
  let nombre = $state('')
  let contador = $state(0)
</script>

<main>
  <p class="etiqueta">Taller práctico de Svelte 5</p>
  <h1>Mi primera página con Svelte</h1>
  <p>Escribe tu nombre y prueba el contador interactivo.</p>

  <section>
    <h2>Escribe tu nombre</h2>
    <input bind:value={nombre} placeholder="Escribe tu nombre..." aria-label="Tu nombre" />
    {#if nombre.trim()}
      <h3>¡Hola, {nombre}!</h3>
    {:else}
      <p class="muted">Esperando tu nombre...</p>
    {/if}
  </section>

  <section>
    <h2>Contador interactivo</h2>
    <output aria-live="polite">{contador}</output>
    <div class="botones">
      <button onclick={() => contador++}>Aumentar +</button>
      <button class="secundario" onclick={() => contador--}>Disminuir −</button>
      <button class="terciario" onclick={() => (contador = 0)}>Reiniciar</button>
    </div>
  </section>
</main>
