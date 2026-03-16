import express from 'express';
import { updateCountry } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Route pour modifier un pays
router.put('/country/:id', checkToken, updateCountry);

export default router;