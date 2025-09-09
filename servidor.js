const express = require('express');
const cors = require('cors');

const app = express();
const puerto = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>{
    res.send(`
        <!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>API de videojuegos</title>
  <style>
    /* Centrado simple y compatible */
    body {
      margin: 0;
      background-color: black;
      color: white;
      font-family: Arial, Helvetica, sans-serif;
      min-height: 100vh;           /* ocupa alto de la ventana */
      display: grid;               /* alternativa moderna a flex */
      place-items: center;         /* centra vertical y horizontal */
      text-align: center;
    }
  </style>
</head>
<body>
  <main>
    <h1>API de videojuegos funcionando</h1>
    <p>Servidor activo</p>
  </main>
</body>
</html>
        `);
});

app.listen(puerto, () => {
  console.log(`Servidor escuchando en http://localhost:${puerto}`);
});