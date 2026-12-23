<script setup>
defineProps({ total: { type: Number, required: true } })
</script>
<template>
  <nav class="navbar navbar-dark barra">
    <div class="container">
      <span class="navbar-brand fw-bold">Titicaca Kantuta</span>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link" to="/">Inicio</router-link>
        <router-link class="nav-link" to="/reservar">Reservar</router-link>
        <router-link class="nav-link" to="/historial">Historial <span class="badge text-bg-warning">{{ total }}</span></router-link>
      </div>
    </div>
  </nav>
</template>
