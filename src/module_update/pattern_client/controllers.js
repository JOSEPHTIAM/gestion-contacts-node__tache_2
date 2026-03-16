import * as repo from './repositorys.js';
import { validateContact } from '../../module_create/pattern_client/validations.js';

/**
 * @swagger
 * /api/client/update/contact/{id}:
 *   put:
 *     summary: Mettre à jour un contact
 *     description: Modifie les informations d'un contact dans l'annuaire personnel.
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
 *       200:
 *         description: Contact mis à jour
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Votre contact a été mis à jour avec succès !
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Contact non trouvé
 */
export const updateMyContact = async (req, res) => {
    const contactId = parseInt(req.params.id);
    if (!contactId) return res.status(400).json({ message: "Erreur ! Identifiant du contact manqué." });

    // On réutilise la validation du module_create pour garder la cohérence (ex: 09 chiffres)
    const error = validateContact(req.body);
    if (error) return res.status(400).json({ message: error });

    const result = await repo.updateContactRepo(req.user.id, contactId, req.body);
    
    if (result[0].affectedRows === 0) {
        return res.status(404).json({ message: "Modification échouée ! Contact introuvable ou ne vous appartient pas." });
    }

    res.json({ message: "Votre contact a été mis à jour avec succès !" });
};