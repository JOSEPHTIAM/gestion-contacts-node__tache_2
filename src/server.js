import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`-----------------------------------------------`);
    console.log(`🚀 Serveur actif sur : http://localhost:${PORT}`);
    console.log(`📁 Dossier : Tache 2 - Annuaire Téléphonique`);
    console.log(`-----------------------------------------------`);
});