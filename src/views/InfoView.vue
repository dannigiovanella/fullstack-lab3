<!--
   SIDA FÖR INFO OM WEBBPLATS OCH REFLEKTION OM VUE
-->

<template>
  <!--Huvudinnehållet på informationssidan-->
  <main class="info-page">
    <!--Sidans intro-->
    <section class="info-header">
      <h1>Om GameShelf</h1>

      <p>
        En digital plats för dig som vill samla och hålla koll på dina
        favoritspel.
      </p>
    </section>

    <!--Information om webbplatsens syfte-->
    <section class="about-section">
      <h2>Om projektet</h2>

      <p>
        Gameshelf är en webbapplikation som är tänkt att fungera lite som en
        digital spelhylla där användaren kan samla och hålla i ordning på sina
        spel. Syftet är att det ska bli lättare att få en överblick på de spel
        man har och vilka som är avklarade. Användaren kan lägga till nya spel,
        se befintlig samling, markera vilka spel som är avklarade och ta bort
        spel som inte längre är aktuella att ha kvar.
      </p>

      <p>
        Applikationen har även potential till att vidareutvecklas med fler
        funktioner för att hantera backlogg eller uppdatera information om
        spelen för att kunna fungera som en komplett lösning för att hantera en
        spelsamling.
      </p>
    </section>

    <!--Information om tekniken på webbplatsen-->
    <section class="tech-section">
      <h2>Teknik och utveckling</h2>

      <p>
        GameShelf är utvecklad med frontend-ramverket Vue och Vite där Vue
        används för att bygga applikationens gränssnitt och hantera
        funktionaliteten och Vite används som utvecklingsmiljö och byggverktyg.
        Applikationen är uppbyggd som en Single Page Application (SPA) som
        innebär att innehållet kan växlas mellan olika vyer utan att hela sidan
        behöver laddas om.
      </p>

      <p>
        Jag har i denna laboration använt mig av Vue’s Composition API med
        script setup för att strukturera komponenternas funktionalitet.
        Applikationen är strukturerad med mindre komponenter som för formulär,
        cards, header och footer, och med hjälp av props så skickas information
        mellan komponenterna, och emit används för att skicka tillbaka händelse
        till den överordnade komponenten. För att automatiskt uppdatera
        gränssnittet så används Vue’s reaktivitet, som tex när informationen i
        spelsamlingen förändras.
      </p>

      <p>
        V-model används för two-way binding och innebär att data kan
        synkroniseras mellan formulärfälten och komponentens reaktiva variabler.
        Det gör att värdena uppdateras automatiskt när användaren skriver eller
        ändrar i formuläret.
      </p>

      <p>
        För navigering mellan de olika vyerna används Vue Router som gör att
        användaren kan växla mellan vyer utan att applikationen behöver laddas
        om.
      </p>

      <p>
        För att hämta och hantera spel så används Fetch API som kommunicerar med
        ett REST API som möjliggör att det går att hämta, lägga till, ta bort
        och uppdatera status av spel i databasen. Backend-lösningen är sedan
        tidigare utvecklat med Fastify och använder PostgreSQL som databas.
      </p>
    </section>

    <!--Reflektion kring VUE-->
    <section class="reflection-section">
      <h2>Reflektion kring Vue.js</h2>

      <p>
        Som ny på Vue så var ramverket relativt enkelt att komma igång med. Både
        installation och uppstart gick smidigt eftersom jag också använde mig av
        Vite som jag har god erfarenhet av sen innan, och det kändes som en bra
        lösning att kombinera dessa framförallt med tanke på kompileringen och
        utvecklingsflödet.
      </p>

      <p>
        Det kändes lite ovant till en början att arbeta med funktionalitet och
        HTML-struktur i samma fil, och då jag är van att jobba med dessa separat
        kändes detta arbetssätt först lite rörigt. Det krävdes också en del
        förståelse för Vue’s olika funktioner och när de skulle användas, och
        det krävdes en del läsning av dokumentation för att få de olika delarna
        på plats med rätt funktioner i projektet. Men när väl förståelsen för
        hur fungerar satt sig så blev det enklare att strukturera upp koden och
        också kunna se hur de olika funktionerna kunde användas tillsammans.
      </p>

      <p>
        Dock va en av de större utmaningarna att får de olika komponenterna att
        kommunicera med varandra, och det krävdes en hel del felsökning och
        justering i kodens struktur för att få allt att fungera. Att sedan
        koppla in API i applikationen kändes dock mer bekant eftersom det inte
        skildes till betydande från tidigare arbetssätt.
      </p>

      <p>
        När jag väl kommit in i Vues arbetssätt så upplevde jag att det
        underlättade mycket under utvecklingen och hur mycket tid man kan spara
        genom att kunna arbeta med reaktiv data och komponenter på detta sätt
        när man väl behärskar ramverket. Jag tycker därför att det har varit
        både lärorikt och roligt att jobba med Vue och jag ser detta som ett
        ramverk som jag är nyfiken på att utforska vidare.
      </p>
    </section>
  </main>
</template>
