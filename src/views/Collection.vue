<!--
    SIDA FÖR SPELSAMLING
    Med lista på spel och formulär för att lägga till ett nytt spel
-->

<script setup>
//Importerar formulärkomponenten
import GameForm from "../components/GameForm.vue";

//Importerar komponenten GameCard
import GameCard from "../components/GameCard.vue";

//Importerar ref från Vue för reaktiv data
// onMounted är lifecycle hook som kör kod när komponent har skapats på sidan
import { ref, onMounted } from "vue";

//Skapar reaktiv lista som innehåller spelsamlingen
//Listan börjar tom och uppdateras när nya spel läggs till
const games = ref([]);

//Håller reda på formulärets version
//När värdet ändras skapar Vue formulärkomponenten på nytt
const formKey = ref(0);

//Håller koll på eventuella felmeddelanden vid tillägg av spel
const addGameError = ref("");

//Håller koll på bekräftelsemeddelande när ett spel har lagts till
const addGameSuccess = ref("");

////// FUNKTIONER //////////

//LÄGG TILL SPEL
// Funktion som tar emot ett nytt spel från GameForm (newGame)
async function addGame(newGame) {
  try {
    //Rensar eventuellt tidigare felmeddelande
    addGameError.value = "";

    //Rensar eventuellt tidigare bekräftelsemeddelande
    addGameSuccess.value = "";

    // Skickar en POST förfrågan till API för att skapa ett nytt spel
    const response = await fetch(import.meta.env.VITE_API_URL, {
      method: "POST",
      //headers anger att info skickas som json
      headers: {
        "Content-Type": "application/json",
      },
      // Omvandlar spelobjektet till JSON innan det skickas
      body: JSON.stringify(newGame),
    });

    //Kontrollerar om anropet lyckades, annars felmeddelande
    if (!response.ok) {
      throw new Error("Kunde inte lägga till spelet.");
    }

    //Hämtar det nytt spelobjekt från APIets svar. sparas i data
    const data = await response.json();

    console.log("Nytt spel från API:", data);
    console.log("Alla spel i listan:", games.value);

    //Lägger till det nya spelet i den reaktiva listan games
    games.value.push(data);

    

    //Sparar ett bekräftelsemeddelande när spelet har lagts till med spelets titel
    addGameSuccess.value = `${data.title} har lagts till i spelsamlingen!`;

    //Ökar formKey med 1 så att vue skapar formuläret på nytt som gör att fältens värde återställs
    formKey.value++;
  } catch (error) {
    // Sparar ett felmeddelande som kan visas för användaren
    addGameError.value = "Det gick inte att lägga till spelet. Försök igen.";

    //Skriver ut eventuella fel i konsolen
    console.error("Fel vid tillägg av spel:", error);
  }
}

//UPPDATERA SPELETS STATUS
//Funktion som uppdaterar spelets status via API
async function updateGame(updatedGame) {
  //Find hittar spelet i den  listan med dess id
  const game = games.value.find((game) => game.id === updatedGame.id);

  //Skapar ett nytt spelobjekt med alla uppgifter och ersätter completed med det nya värdet
  //...game kopierar värdet från befintligt objekt
  const gameToUpdate = {
    ...game,
    completed: updatedGame.completed,
  };

  try {
    //Skickar en PUT-förfrågan till API för det aktuella spelet
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/${updatedGame.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        //Omvandlar spelobjektet till json innan det skickas
        body: JSON.stringify(gameToUpdate),
      },
    );

    //kontrollerar om API anropet lyckats
    if (!response.ok) {
      throw new Error("Kunde inte uppdatera spelet.");
    }

    //Hämtar det uppdaterade spelet från svaret från API
    const data = await response.json();

    //Hittar spelets plats i listan med findIndex
    const index = games.value.findIndex((game) => game.id === data.id);

    //Ersätter det gamla spelobjektet med det uppdaterade
    games.value[index] = data;
  } catch (error) {
    //Skriver ut eventuella fel i konsolen
    console.error("Fel vid uppdatering:", error);
  }
}

//TA BORT SPEL
//Funktion som tar bort ett spel via API
async function deleteGame(id) {
  try {
    //Skickar DELETE-förfrågan till API med spelets id
    const response = await fetch(`${import.meta.env.VITE_API_URL}/${id}`, {
      method: "DELETE",
    });

    //Kontrollerar om anropet lyckats
    if (!response.ok) {
      throw new Error("Kunde inte ta bort spelet.");
    }

    //Tar bort spelet från den reaktiva listan
    //filter skapar en ny lista med alla spel utom det med id som tagits bort
    games.value = games.value.filter((game) => game.id !== id);
  } catch (error) {
    // Skriver ut eventuella fel i konsolen
    console.error("Fel vid borttagning:", error);
  }
}

//HÄMTA FRÅN API
//Funktion som hämtar alla spel från API
async function fetchGames() {
  // Hämtar spel med fetch och hämtar URL til API från .env
  const response = await fetch(import.meta.env.VITE_API_URL);

  // Omvandlar json-datan till javascript-data. väntar in omvandlingen med await
  const data = await response.json();

  //Uppdaterar den reaktiva listan med spelen som hämtats från API
  games.value = data;
}

// Kör funktionen fetchGames när komponent har monterats på sidan
onMounted(() => {
  fetchGames();
});
</script>

<template>
  <!--Huvudinnehåll för spelsamlingen-->
  <main class="collection-page">
    <!--Sidans rubrik och intro-->
    <section class="collection-header">
      <div class="collection-heading">
        <h1>Min spelsamling</h1>

        <p>
          Här samlar du dina spel och håller koll på vilka äventyr du har på
          gång. För visst behöver man en plats att hålla reda på backloggen
          också?
        </p>
      </div>
    </section>

    <!-- Sektion för att lägga till ett nytt spel-->
    <section class="add-game-section">
      <h2>Lägg till ett nytt spel</h2>
      <p>
        Ännu ett spel till samlingen? Vi dömer inte. Fyll i uppgifterna så
        lägger vi till det på hyllan.
      </p>

      <!--FORMULÄR-->
      <div class="game-form-container">
        <!--
        Visar formulärkomponenten för att lägga till nya spel
        @add-game lyssnar efter händelsen från GameForm
        key är ett attribut som håller koll på komponenter
        :key="formKey" gör att komponenten skapas på nytt
         När händelsen skickas anropas funktionen addGameoch spelobjektet tas emot som argument
        -->
        <GameForm :key="`form-${formKey}`" @add-game="addGame" />
        <!--Visar felmedddelande om det inte går att lägga till spel-->
        <p v-if="addGameError" class="error-message">
          {{ addGameError }}
        </p>
        <!--Visar bekräftelsemedddelande om det går att lägga till spel-->
        <p v-if="addGameSuccess" class="success-message">
          {{ addGameSuccess }}
        </p>
      </div>
    </section>

    <!--Sektion där alla spel från api visas-->
    <section class="games-section">
      <div class="games-heading">
        <h2>Alla spel</h2>

        <p class="game-count">
          Antal spel: <span>{{ games.length }}</span>
        </p>
      </div>

      <!--Container för spelkorten-->
      <div class="games-list">
        <!--GameCard.vue kommer här att användas för att visa varje enskilt spel som ett card-->

        <!--Loopar igenom alla spel i den reaktiva listan games
        v-for="game" in games skapar nytt spelkort
        :key="game.id" ger varje kort id
        :game="game" skickar spelobjektet till GameCard med propen game
        @update-game anropar funktionen som hanterar ändring av status på spel
        @delete-game anropar funktion för att ta bort spel
        -->
        <GameCard
          v-for="game in games"
          :key="game.id"
          :game="game"
          @update-game="updateGame"
          @delete-game="deleteGame"
        />
      </div>
    </section>
  </main>
</template>
