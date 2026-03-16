/**
 * @swagger
 * /api/client/delete/contact/{id}:
 *   delete:
 *     summary: Supprimer un contact (refusé)
 *     description: Les utilisateurs ne peuvent pas supprimer leurs propres contacts. Cette action est réservée aux administrateurs.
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
 *       403:
 *         description: Accès refusé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Accès refusé ! Vous ne pouvez pas supprimer vos contacts, veuillez contacter un administrateur.
 */
export const denyDelete = (req, res) => {
    res.status(403).json({ 
        message: "Accès refusé ! Vous ne pouvez pas supprimer vos contacts, veuillez contacter un administrateur." 
    });
};