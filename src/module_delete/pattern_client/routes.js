import express from 'express';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Route qui capture la tentative de suppression et renvoie l'erreur personnalisée
router.delete('/contact/:id', checkToken, (req, res) => {
    res.status(403).json({ 
        message: "Accès refusé ! Vous ne pouvez pas supprimer vos contacts, veuillez contacter un administrateur." 
    });
});

export default router;