
/*
    router/index.js

    Inehåller webbplatsens router-konfiguration.
    Används för navigeringen mellan
    olika vyer i applikationen utan att hela sidan behöver laddas om
*/

// Importerar vues-routers inbyggda funktioner för att skapa routern
// createRouter används för att skapa router
// createWebHistory aktiverar navigering med vanliga webbadresser
import { createRouter, createWebHistory } from 'vue-router'

// Importerar de tre vyerna som ska kunna visas
import HomeView from '../views/HomeView.vue'
import Collection from '../views/Collection.vue'
import InfoView from '../views/InfoView.vue'

// Skapar en lista med olika routes
const routes = [

    // Startsidan visas när besökaren går till rootadressen
    {
        path: '/',
        name: 'home',
        component: HomeView
    },

    // Spelsamlingen visas när besökaren går till /collection
    {
        path: '/collection',
        name: 'collection',
        component: Collection
    },

    // Informationssidan visas när besökaren går till /info
    {
        path: '/info',
        name: 'info',
        component: InfoView
    }

]

// Skapar routern och anger hur webbadresserna ska hanteras med vue router-funktion
const router = createRouter({

    // Använder vanliga webbadresser utan # i adressfältet med vue router-funktion
    history: createWebHistory(),

    // Kopplar samman webbadresserna med rätt komponenter
    routes

})

// Gör routern tillgänglig för resten av webbplatsen
export default router
