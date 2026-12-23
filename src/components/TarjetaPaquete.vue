<script setup>
defineProps({ paquete: { type: Object, required: true } })
defineEmits(['elegir'])
</script>
<template>
  <article class="card h-100 tarjeta">
    <div class="card-body d-flex flex-column">
      <h2 class="h5">{{ paquete.nombre }}</h2>
      <p class="mb-1">{{ paquete.destino }} · {{ paquete.dias }} día(s) · {{ paquete.fecha }}</p>
      <p class="fs-4 fw-bold">S/ {{ paquete.precio }}</p>
      <p :class="paquete.libres ? 'text-success' : 'text-danger'">{{ paquete.libres }} cupos libres</p>
      <button class="btn btn-kantuta mt-auto" :disabled="!paquete.libres" @click="$emit('elegir', paquete.id)">Reservar</button>
    </div>
  </article>
</template>
