
<!--
    SIDA FÖR SPELSAMLING
    Med lista på spel och formulär för att lägga till ett nytt spel
-->

<template>
    <!--Huvudinnehåll för spelsamlingen-->
    <main class="collection-page">

        <!--Sidans rubrik och intro-->
        <section class="collection-header">

            <div class="collection-heading">
                <h1>Min spelsamling</h1>

                <p>
                    Här hittar du alla spel i din samling.
                    Lägg till nya favoriter och håll koll på dina spel.
                </p>
            </div>

        </section>

        <!-- Sektion för att lägga till ett nytt spel-->
        <section class="add-game-section">

            <h2>Lägg till ett spel</h2>

            <!--SKAPA OCH LÄGG TILL FORMULÄRKOMPONENT-->
            <div class="game-form-container">
                <!-- GameForm.vue med formulär-->
            </div>

        </section>

        <!--Sektion där alla spel från api visas-->
        <section class="games-section">

            <div class="games-heading">
                <h2>Alla spel</h2>

                <!--VISA HÄR HUR MÅNGA SPEL SOM FINNS I SAMLING (FIXA SENARE)-->
                <p class="game-count">
                    Antal spel: <span>0</span>
                </p>
            </div>

            <!--Container för spelkorten-->
            <div class="games-list">

                <!--GameCard.vue kommer här att användas för att visa varje enskilt spel som ett card-->

            </div>

        </section>

    </main>
</template>
