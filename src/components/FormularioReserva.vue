<script setup>
import { reactive, computed } from 'vue'
const props = defineProps({
  paquetes: { type: Array, required: true },
  inicial: { type: Number, default: 0 }
})
const emit = defineEmits(['confirmada'])
const f = reactive({ cliente: '', correo: '', paqueteId: props.inicial, personas: 1 })
const elegido = computed(() => props.paquetes.find(p => p.id === f.paqueteId))
const total = computed(() => (elegido.value?.precio || 0) * (f.personas || 0))
const error = computed(() => {
  if (!elegido.value) return 'Elige un paquete.'
  if (!Number.isInteger(f.personas) || f.personas < 1) return 'Indica al menos 1 persona.'
  if (f.personas > elegido.value.libres) return `Solo quedan ${elegido.value.libres} cupos.`
  return ''
})
function enviar() {
  if (error.value) return
  emit('confirmada', { ...f, total: total.value, paquete: elegido.value.nombre, fecha: elegido.value.fecha })
}
</script>
<template>
  <form class="card card-body tarjeta" @submit.prevent="enviar">
    <input class="form-control mb-3" v-model.trim="f.cliente" placeholder="Nombre completo" required>
    <input class="form-control mb-3" v-model.trim="f.correo" type="email" placeholder="Correo" required>
    <select class="form-select mb-3" v-model.number="f.paqueteId">
      <option :value="0">Selecciona un paquete</option>
      <option v-for="p in paquetes" :key="p.id" :value="p.id">{{ p.nombre }} (S/ {{ p.precio }})</option>
    </select>
    <input class="form-control mb-3" v-model.number="f.personas" type="number" min="1">
    <div v-if="error" class="alert alert-warning">{{ error }}</div>
    <p v-else class="fs-4">Total: <strong>S/ {{ total }}</strong></p>
    <button class="btn btn-kantuta" :disabled="!!error">Confirmar reserva</button>
  </form>
</template>
