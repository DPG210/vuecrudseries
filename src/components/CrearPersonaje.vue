<template>
    <div>
        <h1>A cREAR</h1>
        <form v-on:submit.prevent="crearPersonaje">
            <label for="">Id personaje</label><br>
            <input type="number" class="form-control" v-model="personaje.idPersonaje"><br>
            <label for="">Nombre</label><br>
            <input type="text" class="form-control" v-model="personaje.nombre"><br>
            <label for="">Imagen</label><br>
            <input type="text" class="form-control" v-model="personaje.imagen"><br>
            <label for="">Id Serie</label><br>
            <select v-model="personaje.idSerie">
                <option v-for="ser in series" :key="ser" :value="ser.idSerie" >{{ ser.nombre }}</option>
            </select><br>
            <button class="btn btn-warning">Crear</button>
        </form>
    </div>
</template>

<script>
import ServiceSeries from '@/service/ServiceSeries';
const service= new ServiceSeries();
    export default{
        name:"CrearPersonaje",
        data(){
            return{
                personaje:{
                    idPersonaje:0,
                    nombre:"",
                    imagen:"",
                    idSerie:0
                },
                series:[]
            }
        },
        methods:{
            crearPersonaje(){
                service.crearPersonaje(this.personaje).then(()=>{
                    this.$router.push("/");
                })
            }
        },
        mounted(){
            service.getSeries().then((result)=>{
                console.log(result)
                this.series=result
            })
        }

    }
</script>