import * as repo from './repositorys.js';
import { validateSearch } from '../../module_create/pattern_client/validations.js'; // Import depuis create pour l'exemple

/**
 * @swagger
 * /api/client/search/contact/{criteria}:
 *   get:
 *     summary: Rechercher un contact
 *     description: Recherche un contact par numéro de téléphone ou ID dans l'annuaire personnel.
 *     tags: [Contacts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: criteria
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 1
 *           maxLength: 100
 *         description: Critère de recherche (numéro ou ID)
 *         example: 123456789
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
 *                   example: Contact trouvé !
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     firstName:
 *                       type: string
 *                       example: Alice
 *       404:
 *         description: Contact non trouvé
 */
export const searchContact = async (req, res) => {
    const { criteria } = req.params;
    
    // Validation du critère de recherche
    const error = validateSearch({ criteria });
    if (error) return res.status(400).json({ message: error });

    const result = await repo.findOneContact(req.user.id, criteria);
    
    if (!result || result.length === 0) {
        return res.status(404).json({ message: "Désolé, aucun contact ne correspond à votre recherche." });
    }

    res.json({ message: "Contact trouvé !", data: result[0] });
};