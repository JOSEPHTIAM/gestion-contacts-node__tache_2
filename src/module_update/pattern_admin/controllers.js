import * as repo from './repositorys.js';
import { validateCountry } from '../../module_create/pattern_admin/validations.js';

/**
 * @swagger
 * /api/admin/update/country/{id}:
 *   put:
 *     summary: Mettre à jour un pays
 *     description: Modifie les informations d'un pays (réservé aux admins).
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du pays
 *         example: 1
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
 *       200:
 *         description: Pays mis à jour
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Les informations du pays ont été modifiées avec succès !
 *       400:
 *         description: Données invalides
 */
export const updateCountry = async (req, res) => {
    const countryId = parseInt(req.params.id);
    if (!countryId) return res.status(400).json({ message: "Erreur ! Identifiant du pays manqué." });

    const error = validateCountry(req.body);
    if (error) return res.status(400).json({ message: error });

    await repo.updateCountryRepo(countryId, req.body);
    res.json({ message: "Les informations du pays ont été modifiées avec succès !" });
};