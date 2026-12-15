# Laboration 3 - Skapa webbapplikation med Vue.js

## Länk till webbapplikation:  
https://fullstack-lab3.vercel.app/ 

## Gameshelf

GameShelf är en webbapplikation byggd med Vue.js där användaren kan samla och hålla ordning på sina spel i en digital spelhylla. Applikationen gör det möjligt att få en överblick över sin spelsamling och hålla reda på bland annat speltitel, plattform, utgivningsår, betyg och vilka spel som är avklarade.

## Funktioner:
- Visa alla spel i spelsamlingen
- Lägga till nya spel
- Ta bort spel från samlingen
- Markera spel som avklarade eller ej avklarade
- Visa information om varje spel
- Validering av formulär
- 


## Tekniker

### Frontend
- Vue.js 
- Vue Router
- Vite
- Javascript
- CSS
- Fetch API


### Backend
- Fastify
- Node.js
- PostgreSQL

Applikationen kommunicerar med ett REST API som utvecklades i en tidigare laboration.


## Installation och uppstart

För att köra projektet lokalt behöver du ha Node.js och npm installerat

1. Klona projektet från GitHub:  
git clone https://github.com/dannigiovanella/fullstack-lab3.git 

2. Gå till projektmappen:  
cd laboration_3

3. Installera projektets beroenden:  
npm install

4. Skapa en .env-fil i projektets rotmapp och ange adressen till API:  
VITE_API_URL=https://dt193g-laboration-2.onrender.com/games

5. 5.	Starta utvecklingsservern:  
npm run dev  


Applikationen blir då tillgänglig på den lokala adress som visas i terminalen

## Bygga projektet
För att bygga applikationen kör du:  
npm run build

## Projketstruktur

## Projektstruktur

- public/
- src/
  - assets/
  - components/
    - Footer.vue
    - GameCard.vue
    - GameForm.vue
    - Header.vue
  - router/
    - index.js
  - views/
    - HomeView.vue
    - Collection.vue
    - InfoView.vue
  - App.vue
  - main.js
  - style.css
- .gitignore
- index.html
- package.json
- vite.config.js



