<!--
    Komponent för formulär att lägga till
    nya spel i GameShelf.
-->

<!--INSTÄLLNINGAR FÖR FORMULÄR-->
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

//Checkbox börjar false = inte ikryssad
const completed = ref(false);

//VALIDERING
//Reaktiva variabler som håller reda på felmeddelanden i formuläret. Börjar som tomma värden
const titleError = ref("");
const platformError = ref("");
const yearError = ref("");
const ratingError = ref("");

//SKICKA FORMULÄR
//funktionen submitForm  körs när användaren skickar formuläret
//Samlar formulärets värden i objektet newGame
//value används för att komma åt värdet i ref
//Number är javaScript-funktion som omvandlar värdet till ett tal för att API förväntar sig detta
function submitForm() {
  //Validering
  //Tömmer tidigare felmeddelanden innan ny validering
  titleError.value = "";
  platformError.value = "";
  yearError.value = "";
  ratingError.value = "";

  //Tar bort mellanslag i början och slutet av texten
  //Resultat av trimmade värden sparas i cleanTitle och cleanPlatform
  const cleanTitle = title.value.trim();
  const cleanPlatform = platform.value.trim();

  //Kontrollerar att användaren har angett titel, annars felmeddelande
  if (!cleanTitle) {
    titleError.value = "Du måste ange en speltitel.";
  }

  //Kontrollerar att användaren har angett plattform, annars felmeddelande
  if (!cleanPlatform) {
    platformError.value = "Du måste ange en plattform.";
  }

  //Kontrollerar att ett utgivningsår har angetts, ananrs felmeddelande
  if (release_year.value === "") {
    yearError.value = "Du måste ange ett utgivningsår.";
  }
  //Kontrollerar att utgivningsåret är ett heltal, annars felmeddelande
  else if (!Number.isInteger(Number(release_year.value))) {
    yearError.value = "Utgivningsåret måste vara ett heltal.";
  }

  //Kontrollerar om användaren har angett ett ratingvärde
  //rating är frivilligt så det behövs bara kontrollera fältet om det innehåller ett värde
  if (rating.value !== "") {
    //Omvandlar rating från text till ett tal
    const gameRating = Number(rating.value);

    //Om värde angett kontrolleras att betyget ligger mellan 0 och 10
    if (gameRating < 0 || gameRating > 10) {
      ratingError.value = "Betyget måste vara mellan 0 och 10.";
    }
  }

  //Kontrollerar om något av fälten har fått error
  //Om minst ett fel finns avbryts funktionen
  if (
    titleError.value ||
    platformError.value ||
    yearError.value ||
    ratingError.value
  ) {
    return;
  }

  //SKAPA SPELOBJEKT
  //Skapar nytt spelobjket med formulätets värden
  const newGame = {
    title: cleanTitle,
    platform: cleanPlatform,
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
  <!--
  Formulär för att lägga till ett spel
  @submit.prevent lyssna r efter att formuläret skickas och förhindrar
  omladdninga av sida
  novalidate stänger av HTMLS egna validering -->
  <form class="game-form" @submit.prevent="submitForm" novalidate>
    <!--TITEL-->
    <!--v-model används som tvåvägskoppling. Uppdateras när användare skriver titel-->
    <div class="form-group">
      <label for="title">Speltitel</label>
      <input
        type="text"
        id="title"
        name="title"
        placeholder="Ange spelets titel"
        v-model="title"
        required
      />
      <!--
      Validering
      v-if kontrollerar om det finns error
      {{ titleError }} skriver ut felmeddelande för titeln
      -->
      <p v-if="titleError" class="error-message">
        {{ titleError }}
      </p>
    </div>

    <!--
    PLATTFORM
    v-model används som tvåvägskoppling. Kopplar formulärfältet till den
    reaktiva variabeln platform -->
    <div class="form-group">
      <label for="platform">Plattform</label>
      <input
        type="text"
        id="platform"
        name="platform"
        placeholder="Ex. PC eller PS5"
        v-model="platform"
        required
      />

      <!--Validering 
      v-if kontrollerar om det finns error
      {{ platformError }} skriver ut felmeddelande för plattform-->
      <p v-if="platformError" class="error-message">
        {{ platformError }}
      </p>
    </div>

    <!--
    UTGIVNINGSÅR
    v-model används som tvåvägskoppling. Kopplar formulärfältet till den reaktiva variabeln release-year
    step="1" gör att fäl ska innehålla heltal
    -->
    <div class="form-group">
      <label for="release_year">Utgivningsår</label>
      <input
        type="number"
        id="release_year"
        name="release_year"
        placeholder="Ange utgivningsår"
        v-model="release_year"
        required
        step="1"
      />

      <!--Validering 
      v-if kontrollerar om det finns error
      {{ yearError }} skriver ut felmeddelande för utgivningsår-->
      <p v-if="yearError" class="error-message">
        {{ yearError }}
      </p>
    </div>

    <!--
    BETYG
    Tillåter betyg med en decimal
    Minstavärde 0 och max 10
    v-model används som tvåvägskoppling. Kopplar formulärfältet till den reaktiva variabeln rating
    step="0.1" gör att det fungerar med decimaltal
    -->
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

      <!--Validering 
      v-if kontrollerar om det finns error
      {{ ratingError }} skriver ut felmeddelande för rating-->
      <p v-if="ratingError" class="error-message">
        {{ ratingError }}
      </p>
    </div>

    <!--
    AVKLARAT?
    v-model används som tvåvägskoppling. Kopplar checkbox till den reaktiva variabeln completed
    -->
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
