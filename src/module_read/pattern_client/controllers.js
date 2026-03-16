import * as repo from './repositorys.js';

/**
 * @swagger
 * /api/client/read/contacts:
 *   get:
 *     summary: Lister les contacts personnels
 *     description: Récupère la liste de tous les contacts de l'utilisateur connecté.
 *     tags: [Contacts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des contacts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Voici la liste de vos contacts personnels.
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       firstName:
 *                         type: string
 *                         example: Alice
 *                       lastName:
 *                         type: string
 *                         example: Dupont
 *                       phoneNumber:
 *                         type: string
 *                         example: 123456789
 */
export const listMyContacts = async (req, res) => {
    const data = await repo.getMyContacts(req.user.id);
    res.json({ message: "Voici la liste de vos contacts personnels.", data });
};

/**
 * @swagger
 * /api/client/read/contacts/{id}:
 *   get:
 *     summary: Afficher un contact spécifique
 *     description: Récupère les détails d'un contact par son ID.
 *     tags: [Contacts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du contact
 *         example: 1
 *     responses:
 *       200:
 *         description: Contact trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Contact trouvé avec succès.
 *                 contact:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     firstName:
 *                       type: string
 *                       example: Alice
 *       404:
 *         description: Contact introuvable
 */
export const showMyContact = async (req, res) => {
    const search = req.params.search;
    if (!search) return res.status(400).json({ message: "Erreur ! Critère de recherche manqué." });

    const contact = await repo.getContactDetail(req.user.id, search);
    if (!contact || contact.length === 0) return res.status(404).json({ message: "Contact introuvable dans votre annuaire." });
    
    res.json({ message: "Contact trouvé avec succès.", contact: contact[0] });
};