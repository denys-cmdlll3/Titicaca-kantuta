import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from '../views/Inicio.vue'
import NuevaReserva from '../views/NuevaReserva.vue'
import Historial from '../views/Historial.vue'

const routes = [
  { path: '/', name: 'inicio', component: Inicio },
  { path: '/reservar', name: 'reservar', component: NuevaReserva },
  { path: '/historial', name: 'historial', component: Historial }
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})
