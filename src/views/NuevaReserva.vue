<script setup>
import { inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormularioReserva from '../components/FormularioReserva.vue'
const catalogo = inject('catalogo')
const agregar = inject('agregar')
const route = useRoute()
const router = useRouter()
function guardar(r) { agregar(r); router.push('/historial') }
</script>
<template>
  <h1 class="titulo">Nueva reserva</h1>
  <div class="row justify-content-center"><div class="col-md-7">
    <FormularioReserva :paquetes="catalogo" :inicial="Number(route.query.paquete) || 0" @confirmada="guardar" />
  </div></div>
</template>
