// Importation du module Express
const express = require('express');
const path = require('path');

// Création de l'application Express
const app = express();

// Définition du port
const PORT = 3000;

// Middleware pour servir les fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware personnalisé pour vérifier les heures de travail
// Vérifie si la requête est faite pendant les heures ouvrables (Lundi-Vendredi, 9h-17h)
const checkWorkingHours = (req, res, next) => {
    // Obtenir la date et l'heure actuelles
    const now = new Date();
    const day = now.getDay(); // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
    const hour = now.getHours(); // Heure au format 24h

    // Vérifier si c'est un jour de semaine (Lundi=1 à Vendredi=5)
    const isWeekday = day >= 1 && day <= 5;
    
    // Vérifier si c'est entre 9h et 17h
    const isWorkingHours = hour >= 9 && hour < 17;

    // Si c'est pendant les heures de travail, continuer
    if (isWeekday && isWorkingHours) {
        next();
    } else {
        // Sinon, envoyer un message d'erreur
        res.send(`
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Service Non Disponible</title>
                <link rel="stylesheet" href="/css/style.css">
            </head>
            <body>
                <div class="container">
                    <div class="error-message">
                        <h1>🕐 Service Non Disponible</h1>
                        <p>Notre site web est uniquement disponible pendant les heures de travail :</p>
                        <ul>
                            <li><strong>Du Lundi au Vendredi</strong></li>
                            <li><strong>De 9h00 à 17h00</strong></li>
                        </ul>
                        <p>Veuillez revenir pendant nos heures d'ouverture.</p>
                        <p class="current-time">Heure actuelle : ${now.toLocaleString('fr-FR')}</p>
                    </div>
                </div>
            </body>
            </html>
        `);
    }
};

// Appliquer le middleware à toutes les routes
app.use(checkWorkingHours);

// Route pour la page d'accueil
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

// Route pour la page "Nos Services"
app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

// Route pour la page "Contact"
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📅 Site disponible du Lundi au Vendredi, de 9h à 17h`);
});
