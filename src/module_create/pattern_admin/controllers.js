import * as repo from './repositorys.js';
import { validateCountry } from './validations.js'; // Assurez-vous que ce fichier existe
import bcrypt from 'bcryptjs';

/**
 * @swagger
 * /api/admin/create/country:
 *   post:
 *     summary: Créer un pays
 *     description: Ajoute un nouveau pays à la base de données (réservé aux admins).
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - isoCode
 *               - phoneCode
 *             properties:
 *               name:
 *                 type: string
 *                 example: France
 *               isoCode:
 *                 type: string
 *                 example: FR
 *               phoneCode:
 *                 type: string
 *                 example: +33
 *     responses:
 *       201:
 *         description: Pays créé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Succès ! Le pays a été ajouté à la base de données.
 *       400:
 *         description: Données invalides
 */
export const addCountry = async (req, res) => {
    const error = validateCountry(req.body);
    if (error) return res.status(400).json({ message: error });

    await repo.insertCountry(req.body);
    res.status(201).json({ message: "Succès ! Le pays a été ajouté à la base de données." });
};

/**
 * @swagger
 * /api/admin/create/new-admin:
 *   post:
 *     summary: Créer un administrateur
 *     description: Crée un nouveau compte administrateur (réservé aux admins).
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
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
 *                 example: Admin
 *               lastName:
 *                 type: string
 *                 example: User
 *               email:
 *                 type: string
 *                 format: email
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 example: adminpass123
 *     responses:
 *       201:
 *         description: Admin créé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Succès ! Le nouvel administrateur a été créé.
 */
export const createAdminAccount = async (req, res) => {
    // On peut réutiliser une validation de base pour l'inscription
    const { firstName, lastName, email, password } = req.body;
    
    const hashed = await bcrypt.hash(password, 10);
    await repo.insertAdmin({ firstName, lastName, email, password: hashed });

    res.status(201).json({ message: "Succès ! Le nouvel administrateur a été créé." });
};