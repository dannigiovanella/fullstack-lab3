<!--
    WEBBPLATSENS STARTSIDA
-->

<template>
  <!--Huvudinnehållet på startsidan-->
  <main class="home-page">
    <!--Hero-sektion med bannerbild och intro-->
    <section class="hero-section">
      <!--Container för textinnehållet i hero-sektionen -->
      <div class="hero-content">
        <!--Huvudrubrik-->
        <h1>En plats för alla spel du spelar, och alla du borde spela</h1>

        <!--Kort beskrivning av GameShelf-->
        <p>
          Alla dina spel på ett ställe. Håll koll på vad du äger, vad du spelar
          och vad du fortfarande intalar dig själv att du ska hinna med.
        </p>
      </div>
    </section>

    <!--Sektion med beskrivning av webbplats -->
    <section class="intro-section">
      <h2>Alla spel förtjänar en plats</h2>

      <p>
        Oavsett om spelet är avklarat, pågående eller har legat i backloggen
        sedan 2018.
      </p>

      <!--Länk till spelsamlingen -->
      <RouterLink to="/collection" class="hero-button">
        Visa min spelhylla
      </RouterLink>
    </section>
  </main>
</template>
