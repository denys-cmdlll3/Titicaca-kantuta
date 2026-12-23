<script setup>
import { inject, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import TarjetaPaquete from '../components/TarjetaPaquete.vue'
import FiltroPaquetes from '../components/FiltroPaquetes.vue'
const catalogo = inject('catalogo')
const router = useRouter()
const destino = ref('')
const maximo = ref(200)
const visibles = computed(() => catalogo.value.filter(p =>
  (!destino.value || p.destino === destino.value) && p.precio <= maximo.value))
const elegir = id => router.push({ path: '/reservar', query: { paquete: id } })
</script>
<template>
  <h1 class="titulo">Paseos por el Lago Titicaca</h1>
  <FiltroPaquetes v-model:destino="destino" v-model:maximo="maximo" />
  <p v-if="!visibles.length">No hay paquetes con ese filtro.</p>
  <div class="row g-3">
    <div v-for="p in visibles" :key="p.id" class="col-12 col-sm-6 col-lg-3">
      <TarjetaPaquete :paquete="p" @elegir="elegir" />
    </div>
  </div>
</template>
