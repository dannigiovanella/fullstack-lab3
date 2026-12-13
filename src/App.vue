<!--
    App.vue
    Huvudkomponent för GameShelf-applikationen.

    Komponenten samlar webbplatsens gemensamma delar:
    - Header och footer
    - RouterView som visar den aktuella sidan.
-->

<script setup>
// Importerar gemensamma komponenter
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";

// Importerar RouterView från Vue Router
// fungerar som platshållare där Vue visar vy som motsvarar den aktuella webbadressen.
import { RouterView } from "vue-router";
</script>

<template>
  <!-- Container för hela webbplatsens layout -->
  <div class="app-container">
    <!-- Visar header -->
    <Header />

    <!-- RouterView för att visa de olika vyerna-->
    <RouterView />

    <!-- Visar footer -->
    <Footer />
  </div>
</template>
