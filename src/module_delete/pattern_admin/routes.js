import express from 'express';
import { removeCountry, removeUserContact } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Seul l'admin peut supprimer
router.delete('/country/:id', checkToken, removeCountry);
router.delete('/contact/:id', checkToken, removeUserContact);

export default router;