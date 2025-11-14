const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <body style="font-family: Arial, sans-serif; text-align: center; background-color: #f8f0ff; margin: 50px;">
            <h1>🐳 ¡Hola desde Docker con Node.js! 🐳</h1>
            <p style="background-color: #9b59b6; color: white; padding: 15px; border-radius: 8px;">
                Esta app está corriendo en un contenedor de Node.js. ¡Dinámico! 💻
            </p>
        </body>
    `);
});

app.listen(PORT, console.log());