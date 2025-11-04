import Global from "@/Global";
import axios from "axios";

export default class ServiceSeries {
    getSeries() {
        return new Promise(function (resolve) {
            var request = "api/series";

            axios.get(Global.urlSeries + request).then(response => {
                console.log("Cargando las series");
                resolve(response.data)
            })
        })
    }
    async getDetallesSerie(id) {
        var request = "api/series/" + id;

        var url = Global.urlSeries + request;

        console.log("Cargando la serie");

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Error al obtener las serie:", error);
            throw error;
        }
    }
    getPersonajes(id) {
        return new Promise(function (resolve) {
            var request = "api/Series/PersonajesSerie/" + id;

            axios.get(Global.urlSeries + request).then(response => {
                console.log("Cargando los personajes");
                resolve(response.data);
            })
        })
    }
    crearPersonaje(personaje) {
        return new Promise(function (resolve) {
            var request = "api/personajes"
            axios.post(Global.urlSeries + request, personaje).then(response => {
                console.log("Creando");
                resolve(response);
            })
        })
    }
    async crearPersonajeFetch(personaje) {

        const request = "api/personaje";
        const url = Global.urlSeries + request;

        console.log("Creando personaje...");

        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(personaje)
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        return await response.json();
    }
    getPersonajesTotales() {
        return new Promise(function (resolve) {
            var request = "api/personajes";

            axios.get(Global.urlSeries + request).then(response => {
                console.log("Cargando los personajes");
                resolve(response.data);
            })
        })
    }
    updatePersonaje(idp, ids) {
        return new Promise(function (resolve) {
            var request = "api/personajes/" + idp + "/" + ids;

            axios.put(Global.urlSeries + request).then(response => {
                resolve(response)
            })
        })
    }
    async updatePersonajeFetch(idp, ids) {
        const request = `api/personajes/${idp}/${ids}`;
        const url = Global.urlSeries + request;

        try {
            const response = await fetch(url, {
                method: "PUT"
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            console.log("Personaje movido correctamente");
            return await response.json();
        } catch (error) {
            console.error("Error al actualizar el personaje:", error);
            throw error;
        }
    }
}
