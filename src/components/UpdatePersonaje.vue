<template>
    <div>
        <h1>A mover</h1>
        <form v-on:submit.prevent="modificarPersonaje">
            <label for="">Personaje</label><br>
            <select v-model="personaje">
                <option v-for="per in personajes" :key="per" :value="per.idPersonaje">{{ per.nombre }}</option>
            </select><br>
            <label for="">Serie</label><br>
            <select v-model="serie">
                <option v-for="ser in series" :key="ser"  :value="ser.idSerie">{{ ser.nombre }}</option>
            </select><br>
            <button @click="modificarPersonaje()">Mover</button>
        </form>
    </div>
</template>

<script>
import ServiceSeries from '@/service/ServiceSeries';
import Swal from 'sweetalert2';
const service= new ServiceSeries();
    export default{
        name:"UpdatePersonaje",
        data(){
            return{
                personajes:[],
                personaje:[],
                series:[],
                serie:[]
            }
        },
        methods:{
            modificarPersonaje(){
                Swal.fire({
                title: "Quieres moverlo?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Hacer",
                denyButtonText: `No hacer`
                }).then((result) => {
                /* Read more about isConfirmed, isDenied below */
                if (result.isConfirmed) {
                    Swal.fire("Hecho!", "", "success");
                    service.updatePersonaje(this.personaje,this.serie).then(()=>{
                    this.$router.push("/personajes/"+ this.serie)
                })
                } else if (result.isDenied) {
                    Swal.fire("Changes are not saved", "", "info");
                }
                });
                
            }
        },
        mounted(){
            service.getPersonajesTotales().then((result)=>{
                this.personajes=result;
            });
            service.getSeries().then((result)=>{
                this.series=result;
            })
        }
    }
</script>