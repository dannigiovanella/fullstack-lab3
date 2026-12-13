<!--
    Komponent för formulär att lägga till
    nya spel i GameShelf.
-->

<template>
  <!--Formulär för att lägga till ett spel-->
  <form class="game-form">
    <!--Fält för spelets titel-->
    <div class="form-group">
      <label for="title">Speltitel</label>
      <input
        type="text"
        id="title"
        name="title"
        placeholder="Ange spelets titel"
      />
    </div>

    <!--Fält för spelets plattform-->
    <div class="form-group">
      <label for="platform">Plattform</label>
      <input
        type="text"
        id="platform"
        name="platform"
        placeholder="Ex. PC eller PS5"
      />
    </div>

    <!--Fält för spelets utgivningsår -->
    <div class="form-group">
      <label for="release_year">Utgivningsår</label>
      <input
        type="number"
        id="release_year"
        name="release_year"
        placeholder="Ange utgivningsår"
      />
    </div>

    <!--Fält för spelets betyg-->
    <div class="form-group">
      <label for="rating">Betyg</label>
      <input
        type="number"
        id="rating"
        name="rating"
        placeholder="Ange betyg (0–10)"
        min="0"
        max="10"
        step="0.1"
      />
    </div>

    <!--Ruta för att ange om spelet är avklarat-->
    <div class="form-group checkbox-group">
      <input type="checkbox" id="completed" name="completed" />
      <label for="completed">Jag har klarat spelet</label>
    </div>

    <!--Knapp för att skicka formuläret-->
    <button type="submit" class="submit-button">Lägg till spel</button>
  </form>
</template>
