const express = require('express');
const app = express();
const PORT = 3000;

// Route initiale écrite par la première personne
app.get('/', (req, res) => {
    res.send('Bienvenue sur notre application collaborative !');
});

app.listen(PORT, () => {
    console.log(`Serveur démarré avec succès sur le port ${PORT}`);
});
// Nouvelle route ajoutée pour tester le pipeline CI/CD
app.get('/about', (req, res) => {
    res.send('Cette application a été déployée automatiquement avec Jenkins et Docker ');
});

app.listen(PORT, () => {
    console.log(`Serveur démarré avec succès sur le port ${PORT}`);
});