<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm fixed-top">
    <div class="container-fluid">
      <!-- 🔹 Marca / Título -->
      <router-link class="navbar-brand fw-bold d-flex align-items-center" to="/">
        <i class="bi bi-tv me-2"></i> <!-- Icono opcional -->
        MiApp
      </router-link>

      <!-- 🔹 Botón hamburguesa -->
      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- 🔹 Contenido colapsable -->
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" to="/" active-class="active">Inicio</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/crear" active-class="active">Crear</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/update" active-class="active">Modificar</router-link>
          </li>

          <!-- 🔹 Dropdown -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="navbarDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              series
            </a>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown" >
                <li v-for="serie in series" :key="serie">
                    <router-link :to="'/serie/'+ serie.idSerie">{{ serie.nombre }}</router-link>
                </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import ServiceSeries from '@/service/ServiceSeries';
const service= new ServiceSeries();
export default {
  name: "MenuSeries",
  data(){
    return{
        series:[]
    }
  },
  mounted(){
    service.getSeries().then((result)=>{
        this.series=result
    })
  }
};
</script>

<style scoped>
/* 🎨 Mejoras visuales */
.navbar {
  transition: background-color 0.3s ease-in-out;
}

.navbar-brand {
  font-size: 1.25rem;
  letter-spacing: 0.5px;
}

.nav-link {
  font-weight: 500;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #fff !important;
}

.nav-link.active {
  color: #fff !important;
  text-decoration: underline;
}

/* Espacio para el contenido, ya que el navbar es fixed-top */
body {
  padding-top: 70px;
}
</style>