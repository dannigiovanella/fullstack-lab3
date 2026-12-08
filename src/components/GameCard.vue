
<!--
    Komponent som representerar ett enskilt spel i GameShelf som ett card.
    Varje card ska visa spelets information och ska ha
    en knapp för att ta bort spelet 
-->

<template>
    <!--Container för ett spelkort-->
    <article class="game-card">

        <!--Spel information-->
        <div class="game-info">

            <!--Titel-->
            <h3>Spelets titel</h3>

            <!--Spelets plattform och utgivningsår-->
            <div class="game-details">
                <p>Plattform: PS5</p>
                <p>Utgivningsår: 2026</p>
            </div>

            <!--Rating-->
            <p class="game-rating">
                Betyg: 8.5
            </p>

            <!--Visar om spelet är avklarat eller inte-->
            <p class="game-status">
                Status: Ej avklarat
            </p>

        </div>

        <!--Knapp för att ta bort spelet-->
        <button class="delete-button">Ta bort</button>

    </article>
</template>
