import * as repo from './repositorys.js';

/**
 * @swagger
 * /api/admin/read/countries:
 *   get:
 *     summary: Lister tous les pays
 *     description: Récupère la liste de tous les pays (réservé aux admins).
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des pays
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Liste des pays récupérée
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       name:
 *                         type: string
 *                         example: France
 */
export const listCountries = async (req, res) => {
    const results = await repo.findAllCountries();
    res.json({ message: "Liste des pays récupérée", data: results });
};

/**
 * @swagger
 * /api/admin/read/countries/{id}:
 *   get:
 *     summary: Afficher un pays
 *     description: Récupère les détails d'un pays par son ID (réservé aux admins).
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
 *         description: Pays trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: France
 *       404:
 *         description: Pays non trouvé
 */
export const showCountry = async (req, res) => {
    const result = await repo.findCountryById(req.params.id);
    if (!result.length) return res.status(404).json({ message: "Pays non trouvé." });
    res.json({ data: result[0] });
};

/**
 * @swagger
 * /api/admin/read/all-contacts:
 *   get:
 *     summary: Lister tous les contacts
 *     description: Récupère la liste de tous les contacts de tous les utilisateurs (réservé aux admins).
 *     tags: [Administration]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste globale des contacts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Liste globale de tous les contacts (Accès Admin)
 *                 count:
 *                   type: integer
 *                   example: 10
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
 */
export const getAllContacts = async (req, res) => {
    try {
        const results = await repo.findAllContacts();
        res.json({ 
            message: "Liste globale de tous les contacts (Accès Admin)", 
            count: results.length,
            data: results 
        });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des contacts." });
    }
};