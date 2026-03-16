import express from 'express';
import { listCountries, showCountry, getAllContacts } from './controllers.js';
import { checkToken } from '../../module_authentification/pattern_client/middlewares.js';

const router = express.Router();

// ERREUR POSSIBLE ICI : Si 'getAllContacts' est undefined, ça crash.
router.get('/countries', checkToken, listCountries);
router.get('/countries/:id', checkToken, showCountry);
router.get('/all-contacts', checkToken, getAllContacts); 

export default router;