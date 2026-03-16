import * as service from './services.js';
import * as valid from './validations.js';
import { handleLoginLock, recordAttempt } from './utils.js';

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Inscription d'un nouvel utilisateur
 *     description: Crée un compte utilisateur avec validation des données (email valide, mot de passe >=6 caractères).
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 example: password123
 *     responses:
 *       201:
 *         description: Inscription réussie
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Inscription réussie !
 *                 token:
 *                   type: string
 *                   example: jwt.token.here
 *       400:
 *         description: Données invalides
 */
export const register = async (req, res) => {
    const err = valid.validateSignup(req.body);
    if (err) return res.status(400).json({ message: err });
    
    const token = await service.authService.register(req.body);
    res.status(201).json({ message: "Inscription réussie !", token });
};

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Connexion utilisateur
 *     description: Authentifie un utilisateur avec email et mot de passe, retourne un token JWT.
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Connexion réussie
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Connexion établie !
 *                 token:
 *                   type: string
 *                   example: jwt.token.here
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Identifiants incorrects
 *       429:
 *         description: Trop de tentatives, compte verrouillé
 */
export const login = async (req, res) => {
    const err = valid.validateLogin(req.body);
    if (err) return res.status(400).json({ message: err });

    const lock = handleLoginLock(req.body.email);
    if (!lock.allowed) return res.status(429).json({ message: lock.message });

    const result = await service.authService.login(req.body.email, req.body.password);
    
    if (result.error) {
        recordAttempt(req.body.email, false);
        const feedback = handleLoginLock(req.body.email);
        return res.status(401).json({ message: feedback.message || `Identifiants incorrects. Il vous reste ${feedback.remainingAttempts} essais.` });
    }

    recordAttempt(req.body.email, true);
    res.json({ message: "Connexion établie !", token: result.token });
};

/**
 * @swagger
 * /api/auth/forgot:
 *   post:
 *     summary: Demande de réinitialisation de mot de passe
 *     description: Envoie un code OTP à l'email pour réinitialiser le mot de passe.
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.doe@example.com
 *     responses:
 *       200:
 *         description: Code OTP envoyé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Code OTP envoyé à votre email.
 *       404:
 *         description: Utilisateur non trouvé
 */
export const forgotPassword = async (req, res) => {
    const err = valid.validateForgotPassword(req.body);
    if (err) return res.status(400).json({ message: err });
    
    const success = await service.authService.forgot(req.body.email);
    if (!success) return res.status(404).json({ message: "Utilisateur non trouvé." });
    res.json({ message: "Code OTP envoyé à votre email." });
};

/**
 * @swagger
 * /api/auth/valide_otp:
 *   post:
 *     summary: Validation du code OTP
 *     description: Vérifie le code OTP pour permettre la réinitialisation du mot de passe.
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - otp
 *             properties:
 *               otp:
 *                 type: string
 *                 example: 1234
 *     responses:
 *       200:
 *         description: OTP valide
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Code OTP valide. Vous pouvez maintenant réinitialiser votre mot de passe.
 *       400:
 *         description: OTP invalide ou expiré
 */
export const validateOTP = async (req, res) => {
    if (!req.body.otp) return res.status(400).json({ message: "Erreur ! Veuillez remplir le code OTP que vous avez manqué !" });
    const user = await service.authService.valideOtp(req.body.otp);
    if (!user) return res.status(400).json({ message: "Code OTP invalide ou expiré." });
    res.json({ message: "Code OTP valide. Vous pouvez maintenant réinitialiser votre mot de passe." });
};

/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Réinitialisation du mot de passe
 *     description: Change le mot de passe après validation de l'OTP.
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - otp
 *               - newPassword
 *             properties:
 *               otp:
 *                 type: string
 *                 example: 1234
 *               newPassword:
 *                 type: string
 *                 minLength: 6
 *                 example: newpassword123
 *     responses:
 *       200:
 *         description: Mot de passe réinitialisé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Mot de passe réinitialisé avec succès.
 *       400:
 *         description: Données invalides
 */
export const resetPassword = async (req, res) => {
    const err = valid.validateResetPassword(req.body);
    if (err) return res.status(400).json({ message: err });
    
    const success = await service.authService.resetPassword(req.body.otp, req.body.newPassword);
    if (!success) return res.status(400).json({ message: "Échec de la réinitialisation. Code OTP incorrect." });
    res.json({ message: "Votre mot de passe a été modifié avec succès. Connectez-vous à présent !" });
};

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Déconnexion utilisateur
 *     description: Termine la session de l'utilisateur connecté.
 *     tags: [Authentification]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Déconnexion réussie
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Déconnexion réussie. Votre session est désormais fermée.
 */
export const logout = async (req, res) => {
    // req.user provient du middleware checkToken
    await service.authService.logout(req.user.id);
    res.json({ message: "Déconnexion réussie. Votre session est désormais fermée." });
};