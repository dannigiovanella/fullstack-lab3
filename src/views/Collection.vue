<!--
    SIDA FÖR SPELSAMLING
    Med lista på spel och formulär för att lägga till ett nytt spel
-->

<script setup>
//Importerar formulärkomponenten
import GameForm from "../components/GameForm.vue";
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

      <!--  Din spelhylla

        Antal spel: 0

        Här visas dina spel. Förhoppningsvis fler än du hinner spela!   
        
        -->

      <!--SKAPA OCH LÄGG TILL FORMULÄRKOMPONENT-->
      <div class="game-form-container">
        <!--Visar formulärkomponenten för att lägga till nya spel -->
        <GameForm />
      </div>
    </section>

    <!--Sektion där alla spel från api visas-->
    <section class="games-section">
      <div class="games-heading">
        <h2>Alla spel</h2>

        <!--VISA HÄR HUR MÅNGA SPEL SOM FINNS I SAMLING (FIXA SENARE)-->
        <p class="game-count">Antal spel: <span>0</span></p>
      </div>

      <!--Container för spelkorten-->
      <div class="games-list">
        <!--GameCard.vue kommer här att användas för att visa varje enskilt spel som ett card-->
      </div>
    </section>
  </main>
</template>
