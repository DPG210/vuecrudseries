import { createWebHistory, createRouter } from "vue-router";
import HomeSeries from "./components/HomeSeries.vue";
import SeriesComponent from "./components/SeriesComponent.vue";
import PersonajesComponent from "./components/PersonajesComponent.vue";
import CrearPersonaje from "./components/CrearPersonaje.vue";
import UpdatePersonaje from "./components/UpdatePersonaje.vue";

const myRoutes = [
    { path: "/", component: HomeSeries },
    { path: "/serie/:id", component: SeriesComponent },
    { path: "/personajes/:idserie", component: PersonajesComponent },
    { path: "/crear", component: CrearPersonaje },
    { path: "/update", component: UpdatePersonaje }
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router;