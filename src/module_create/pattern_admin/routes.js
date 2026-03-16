import express from 'express';
import { createAdminAccount, addCountry } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Route pour créer un pays
router.post('/country', checkToken, addCountry);

// Route pour créer un nouvel administrateur
router.post('/new-admin', checkToken, createAdminAccount);

export default router;