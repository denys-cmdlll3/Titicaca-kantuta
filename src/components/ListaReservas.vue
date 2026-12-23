<script setup>
defineProps({ reservas: { type: Array, required: true } })
defineEmits(['cancelar'])
</script>
<template>
  <p v-if="!reservas.length" class="alert alert-info">Todavía no hay reservas.</p>
  <div v-else class="table-responsive">
    <table class="table align-middle">
      <thead><tr><th>Cliente</th><th>Paquete</th><th>Fecha</th><th>Personas</th><th>Total</th><th></th></tr></thead>
      <tbody>
        <tr v-for="r in reservas" :key="r.id">
          <td>{{ r.cliente }}</td><td>{{ r.paquete }}</td><td>{{ r.fecha }}</td><td>{{ r.personas }}</td><td>S/ {{ r.total }}</td>
          <td><button class="btn btn-sm btn-outline-danger" @click="$emit('cancelar', r.id)">Cancelar</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
