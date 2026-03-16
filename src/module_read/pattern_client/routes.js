import express from 'express';
import { listMyContacts, showMyContact } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// Voir ses contacts
router.get('/contacts', checkToken, listMyContacts);
router.get('/contacts/:id', checkToken, showMyContact);

export default router;