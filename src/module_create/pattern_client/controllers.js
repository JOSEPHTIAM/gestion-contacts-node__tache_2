import * as repo from './repositorys.js';
import { validateContact } from './validations.js';

/**
 * @swagger
 * /api/client/create/contact:
 *   post:
 *     summary: Créer un nouveau contact
 *     description: Ajoute un contact à l'annuaire personnel de l'utilisateur connecté, avec validation du numéro de téléphone (9 chiffres).
 *     tags: [Contacts]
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
 *               - phoneNumber
 *               - countryId
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Alice
 *               lastName:
 *                 type: string
 *                 example: Dupont
 *               phoneNumber:
 *                 type: string
 *                 pattern: '^\d{9}$'
 *                 example: 123456789
 *               countryId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Contact créé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Nouveau contact ajouté avec succès à votre annuaire personnel !
 *       400:
 *         description: Données invalides
 */
export const addContact = async (req, res) => {
    const error = validateContact(req.body);
    if (error) return res.status(400).json({ message: error });

    // On récupère l'ID de l'utilisateur connecté via le middleware checkToken
    const contactData = {
        ...req.body,
        userId: req.user.id
    };

    await repo.insertContact(contactData);
    res.status(201).json({ message: "Nouveau contact ajouté avec succès à votre annuaire personnel !" });
};