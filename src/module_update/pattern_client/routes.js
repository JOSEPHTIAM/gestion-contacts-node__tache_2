import express from 'express';
import { updateMyContact } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Route pour modifier son propre contact
router.put('/contact/:id', checkToken, updateMyContact);

export default router;