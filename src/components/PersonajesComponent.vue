<template>
    <div>
        <h1>Personajes serie</h1>
        <table>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Imagen</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="personaje in personajes" :key="personaje">
                    <td>{{ personaje.nombre }}</td>
                    <td>
                        <img :src="personaje.imagen" style="width: 100px; height: 100px;"/>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import ServiceSeries from '@/service/ServiceSeries';
const service= new ServiceSeries();
    export default{
        name:"PersonajesComponent",
        data(){
            return{
                id:"",
                personajes:[]
            }
        },
        mounted(){
            this.id=this.$route.params.idserie;
            service.getPersonajes(this.id).then((result)=>{
                this.personajes=result;
            })
        }
    }
    
</script>