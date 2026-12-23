<script setup>
defineProps({ destino: { type: String, default: '' }, maximo: { type: Number, default: 200 } })
defineEmits(['update:destino', 'update:maximo'])
</script>
<template>
  <div class="row g-3 mb-4">
    <div class="col-md-6">
      <label class="form-label">Destino</label>
      <select class="form-select" :value="destino" @change="$emit('update:destino', $event.target.value)">
        <option value="">Todos</option><option>Uros</option><option>Taquile</option><option>Amantani</option>
      </select>
    </div>
    <div class="col-md-6">
      <label class="form-label">Precio máximo: S/ {{ maximo }}</label>
      <input type="range" class="form-range" min="35" max="200" step="5" :value="maximo"
             @input="$emit('update:maximo', Number($event.target.value))">
    </div>
  </div>
</template>
