<script setup>
import { inject } from 'vue'
import ListaReservas from '../components/ListaReservas.vue'
const reservas = inject('reservas')
const cancelar = inject('cancelar')
</script>
<template>
  <h1 class="titulo">Historial de reservas</h1>
  <ListaReservas :reservas="reservas" @cancelar="cancelar" />
</template>
