<template>
    <div>
        <h1>Serie {{ id }}</h1>
        <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>nombre</th>
                    <th>imagen</th>
                    <th>puntuacion</th>
                    <th>año</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{{ serie.idSerie }}</td>
                    <td>{{ serie.nombre }}</td>
                    <td>
                        <img :src="serie.imagen" alt="" style="width: 100px; height: 100px;"/>
                    </td>
                    <td>{{ serie.puntuacion }}</td>
                    <td>{{ serie.año }}</td>
                </tr>
            </tbody>
        </table>
        <router-link :to="'/personajes/'+serie.idSerie" class="btn btn-info">Personajes</router-link>
        <router-link to="'/" class="btn btn-info">Home</router-link>
    </div>
</template>

<script>
import ServiceSeries from '@/service/ServiceSeries';
const service= new ServiceSeries();
    export default{
        name:"SeriesComponent",
        data(){
            return{
                id:"",
                serie:[]
            }
        },methods:{
            
        },
        mounted(){
            this.id= this.$route.params.id,
            service.getDetallesSerie(this.id).then((result)=>{
                this.serie=result
            })
        },
        watch:{
            '$route.params.id' (nextVal,oldVal){
            if(nextVal!=oldVal){
                this.serie=this.$route.params.id
            }
        }
        }
        
    }
</script>