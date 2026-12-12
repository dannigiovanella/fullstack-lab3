
/*
    main.js
    Startfilen för Vue-applikationen
    Skapar Vue-instanser och registrerar funktioner som behövs för att starta applikationen
*/

// Importerar createApp från Vue
// createApp är färdig funktion som gör att Vue som skapar ny applikation
import { createApp } from 'vue'

// Importerar css-fil
// Styling för hela applikationen
import './style.css'

// Importerar huvudkomponenten 
import App from './App.vue'

// Importerar routern från index.js
import router from './router'

// Skapar en instans av Vue-app med App.vue som huvudkomponent
const app = createApp(App)

// Registrerar Vue Router som ett tillägg i applikationen.
// use används för att installera tillägg
app.use(router)

// Startar Vue-appen och kopplar den till html-elementet med id="app".
app.mount('#app')
