### <!DOCTYPE html>

### <html lang="fr">

### <head>

### &#x20; <meta charset="UTF-8">

### &#x20; <meta name="viewport" content="width=device-width, initial-scale=1.0">

### &#x20; <title>Site de Blagues</title>

### 

### &#x20; <style>

### &#x20;   body {

### &#x20;     margin: 0;

### &#x20;     padding: 0;

### &#x20;     font-family: Arial, sans-serif;

### &#x20;     background: linear-gradient(135deg, #ff9800, #ff5722);

### &#x20;     height: 100vh;

### &#x20;     display: flex;

### &#x20;     justify-content: center;

### &#x20;     align-items: center;

### &#x20;     color: white;

### &#x20;   }

### 

### &#x20;   .container {

### &#x20;     text-align: center;

### &#x20;     background: rgba(0,0,0,0.3);

### &#x20;     padding: 40px;

### &#x20;     border-radius: 20px;

### &#x20;     width: 80%;

### &#x20;     max-width: 600px;

### &#x20;     box-shadow: 0 0 20px rgba(0,0,0,0.3);

### &#x20;   }

### 

### &#x20;   h1 {

### &#x20;     margin-bottom: 20px;

### &#x20;     font-size: 40px;

### &#x20;   }

### 

### &#x20;   #blague {

### &#x20;     font-size: 24px;

### &#x20;     margin: 30px 0;

### &#x20;     min-height: 80px;

### &#x20;   }

### 

### &#x20;   button {

### &#x20;     background: white;

### &#x20;     color: #ff5722;

### &#x20;     border: none;

### &#x20;     padding: 15px 30px;

### &#x20;     font-size: 18px;

### &#x20;     border-radius: 10px;

### &#x20;     cursor: pointer;

### &#x20;     transition: 0.3s;

### &#x20;   }

### 

### &#x20;   button:hover {

### &#x20;     background: #ffe0b2;

### &#x20;     transform: scale(1.05);

### &#x20;   }

### &#x20; </style>

### </head>

### 

### <body>

### 

### &#x20; <div class="container">

### &#x20;   <h1>😂 Générateur de Blagues 😂</h1>

### 

### &#x20;   <div id="blague">

### &#x20;     Clique sur le bouton pour une blague !

### &#x20;   </div>

### 

### &#x20;   <button onclick="nouvelleBlague()">

### &#x20;     Nouvelle Blague

### &#x20;   </button>

### &#x20; </div>

### 

### &#x20; <script>

### &#x20;   const blagues = \[

### &#x20;     "Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau.",

### &#x20;

### &#x20;     "Quel est le comble pour un électricien ? De ne pas être au courant.",

### &#x20;

### &#x20;     "Pourquoi les canards ont-ils autant de plumes ? Pour couvrir leur derrière.",

### &#x20;

### &#x20;     "Que dit une imprimante dans l’eau ? J’ai papier.",

### &#x20;

### &#x20;     "Pourquoi les squelettes ne se battent jamais ? Parce qu’ils n’ont pas le cran.",

### &#x20;

### &#x20;     "Quel fruit déteste les maths ? La pastèque, parce qu’elle a plein de pépins."

### &#x20;   ];

### 

### &#x20;   function nouvelleBlague() {

### &#x20;     const index = Math.floor(Math.random() \* blagues.length);

### &#x20;     document.getElementById("blague").innerText = blagues\[index];

### &#x20;   }

### &#x20; </script>

### 

### </body>

### </html>

