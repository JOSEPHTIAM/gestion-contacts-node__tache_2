import * as repo from './repositorys.js';

/**
 * @swagger
 * /api/admin/delete/country/{id}:
 *   delete:
 *     summary: Supprimer un pays
 *     description: Supprime définitivement un pays de la base de données (réservé aux admins).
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
 *     responses:
 *       200:
 *         description: Pays supprimé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Le pays a été supprimé définitivement du système.
 *       400:
 *         description: ID invalide
 */
export const removeCountry = async (req, res) => {
    const id = parseInt(req.params.id);
    if (!id) return res.status(400).json({ message: "Erreur ! Identifiant du pays manqué." });

    await repo.deleteCountryRepo(id);
    res.json({ message: "Le pays a été supprimé définitivement du système." });
};

/**
 * @swagger
 * /api/admin/delete/contact/{id}:
 *   delete:
 *     summary: Supprimer un contact utilisateur
 *     description: Supprime un contact appartenant à un utilisateur (réservé aux admins).
 *     tags: [Administration]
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
 *         description: Contact supprimé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: L'administrateur a supprimé le contact avec succès.
 *       400:
 *         description: ID invalide
 *       404:
 *         description: Contact non trouvé
 */
export const removeUserContact = async (req, res) => {
    const id = parseInt(req.params.id);
    if (!id) return res.status(400).json({ message: "Erreur ! Identifiant du contact manqué." });

    const result = await repo.deleteUserContactRepo(id);
    
    if (result[0].affectedRows === 0) {
        return res.status(404).json({ message: "Suppression échouée. Ce contact n'existe pas." });
    }

    res.json({ message: "L'administrateur a supprimé le contact avec succès." });
};