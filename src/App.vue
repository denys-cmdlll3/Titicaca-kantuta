<script setup>
import { reactive, computed, provide, watch } from 'vue'
import NavBar from './components/NavBar.vue'
import { paquetes } from './datos.js'

function cargar() {
  try { return JSON.parse(localStorage.getItem('reservas')) || [] } catch { return [] }
}
const reservas = reactive(cargar())
watch(reservas, v => localStorage.setItem('reservas', JSON.stringify(v)), { deep: true })

// Cupos libres = cupos del paquete - personas ya reservadas
const catalogo = computed(() => paquetes.map(p => ({
  ...p,
  libres: p.cupos - reservas.filter(r => r.paqueteId === p.id).reduce((s, r) => s + r.personas, 0)
})))

provide('catalogo', catalogo)
provide('reservas', reservas)
provide('agregar', r => reservas.push({ ...r, id: Date.now() }))
provide('cancelar', id => reservas.splice(reservas.findIndex(r => r.id === id), 1))
</script>

<template>
  <NavBar :total="reservas.length" />
  <main class="container py-4"><router-view /></main>
</template>
