import express from 'express';
// On importe tout le contrôleur sous l'alias 'ctrl'
import * as ctrl from './controllers.js'; 
import { checkToken } from './middlewares.js';

const router = express.Router();

// Vérifie bien que ces noms correspondent aux "export const ..." de ton controllers.js
router.post('/register', ctrl.register);
router.post('/login', ctrl.login);
router.post('/forgot', ctrl.forgotPassword); // Ligne 10 probable
router.post('/valide_otp', ctrl.validateOTP);
router.post('/reset-password', ctrl.resetPassword);

// Route privée
router.post('/logout', checkToken, ctrl.logout);

export default router;