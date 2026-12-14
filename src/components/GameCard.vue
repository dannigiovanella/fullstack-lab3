<!--
    Komponent som representerar ett enskilt spel i GameShelf som ett card.
    Varje card ska visa spelets information och ska ha
    en knapp för att ta bort spelet 
-->

<script setup>
// defineProps är en vue-funktion som används för att ange vilken information komponenten kan ta emot
//Komponenten tar emot ett spelobjekt med propen game
defineProps({
  game: Object,
});

//defineEmits anger vilka händelser komponenten kan skicka. Sparas i variabeln emit
//update-game används när spelets status ändras (avklarat eller inte avklarat)
//delete-game används när användare vill ta bort ett spel
const emit = defineEmits(["update-game", "delete-game"]);
</script>

<template>
  <!--Container för ett spelkort-->
  <article class="game-card">
    <!--Spel information-->
    <div class="game-info">
      <!--Titel-->
      <h3>{{ game.title }}</h3>

      <!--Spelets plattform och utgivningsår-->
      <div class="game-details">
        <p>Plattform: {{ game.platform }}</p>
        <p>Utgivningsår: {{ game.release_year }}</p>
      </div>

      <!--Rating-->
      <p class="game-rating">Betyg: {{ game.rating ?? "Ej betygsatt" }}</p>

      <!--Visar om spelet är avklarat eller inte-->
      <!--Checkbox för att markera om spelet är avklarat
      :checked="game.completed" kopplar checkbox till spelets status
      @change lyssnar efter förändringar
      emit skickar händelsen till Collection
      game.id anger vilket spel som uppdateras
      $event.target.checked hämtar checkboxens nya värde (true eller false)
      -->
      <div class="game-status">
        <label>
          <input
            type="checkbox"
            :checked="game.completed"
            @change="
              emit('update-game', {
                id: game.id,
                completed: $event.target.checked,
              })
            "
          />
          <span>Avklarat</span>
        </label>
      </div>
    </div>

    <!--Knapp för att ta bort spelet
    @click lyssnar efter klick av knapp
    emit skickar händelsen till Collection
    game.id skickar id på det spel som ska tas bort-->
    <button class="delete-button" @click="emit('delete-game', game.id)">
      Ta bort
    </button>
  </article>
</template>
