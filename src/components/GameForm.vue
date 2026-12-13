<!--
    Komponent för formulär att lägga till
    nya spel i GameShelf.
-->

<!--Inställningar för formulär-->
<script setup>
// ref importeras från Vue och används för att skapa reaktiv data (håller reda på värdet och upptäcker när det ändras)
import { ref } from "vue";

//defineEmits är en vue-funktion som deklarerar vilka händelser en komponent kan skicka till sin förälder
//add-game är händelsen som lägger till ett spel
const emit = defineEmits(["add-game"]);

// reaktiva variabler som håller reda på formulärets värden
// ref används för att göra reaktiva värden. Fält börjar som tomma värden
const title = ref("");
const platform = ref("");
const release_year = ref("");
const rating = ref("");

// Checkbox börjar false = inte ikryssad
const completed = ref(false);

//funktionen submitForm  körs när användaren skickar formuläret
//Samlar formulärets värden i objektet newGame
//value används för att komma åt värdet i ref
//Number är javaScript-funktion som omvandlar värdet till ett tal för att API förväntar sig detta
function submitForm() {

  const newGame = {
    title: title.value,
    platform: platform.value,
    release_year: Number(release_year.value),
    // Kontrollerar om betygsfältet är tomt. vid tomt skickas null, annars omvandlas värdet till ett tal med Number (för API)
    rating: rating.value === "" ? null : Number(rating.value),
    completed: completed.value,
  };

  //emit skickar händelsen add-game till Collection med nya spelobjektet som information
  emit("add-game", newGame);

  // Skriver ut objektet i konsolen
  console.log(newGame);
}
</script>

<template>
  <!--Formulär för att lägga till ett spel-->
  <!--@submit.prevent lyssna r efter att formuläret skickas och förhindrar omladdninga av sida-->
  <form class="game-form" @submit.prevent="submitForm">
    <!--Fält för spelets titel-->
    <!--v-model används som tvåvägskoppling. Uppdateras när användare skriver titel-->

    <div class="form-group">
      <label for="title">Speltitel</label>
      <input
        type="text"
        id="title"
        name="title"
        placeholder="Ange spelets titel"
        v-model="title"
      />
    </div>

    <!--Fält för spelets plattform-->
    <!--v-model används som tvåvägskoppling. Kopplar formulärfältet till den reaktiva variabeln platform-->
    <div class="form-group">
      <label for="platform">Plattform</label>
      <input
        type="text"
        id="platform"
        name="platform"
        placeholder="Ex. PC eller PS5"
        v-model="platform"
      />
    </div>

    <!--Fält för spelets utgivningsår -->
    <!--v-model används som tvåvägskoppling. Kopplar formulärfältet till den reaktiva variabeln release-year-->
    <div class="form-group">
      <label for="release_year">Utgivningsår</label>
      <input
        type="number"
        id="release_year"
        name="release_year"
        placeholder="Ange utgivningsår"
        v-model="release_year"
      />
    </div>

    <!--Fält för spelets betyg-->
    <!--Tillåter betyg med en decimal -->
    <!--Minstavärde 0 och max 10-->
    <!--v-model används som tvåvägskoppling. Kopplar formulärfältet till den reaktiva variabeln rating-->
    <div class="form-group">
      <label for="rating">Betyg</label>
      <input
        type="number"
        id="rating"
        name="rating"
        placeholder="Valfritt betyg (0–10)"
        min="0"
        max="10"
        step="0.1"
        v-model="rating"
      />
    </div>

    <!--Ruta för att ange om spelet är avklarat-->
    <!--v-model används som tvåvägskoppling. Kopplar checkbox till den reaktiva variabeln completed-->
    <div class="form-group checkbox-group">
      <input
        type="checkbox"
        id="completed"
        name="completed"
        v-model="completed"
      />
      <label for="completed">Jag har klarat spelet</label>
    </div>

    <!--Knapp för att skicka formuläret-->
    <button type="submit" class="submit-button">Lägg till spel</button>
  </form>
</template>
