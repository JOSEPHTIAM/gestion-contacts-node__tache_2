import jwt from 'jsonwebtoken';
import { db } from '../../config/db.js';
import { users } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
 
export const checkToken = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Accès refusé, token manquant." });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Vérification de la version du token (Logout)
        const [user] = await db.select().from(users).where(eq(users.id, decoded.id));
        if (!user || user.tokenVersion !== decoded.version) {
            return res.status(401).json({ message: "Session expirée par déconnexion, reconnectez-vous." });
        } 

        req.user = user;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Token déjà expiré en 24h, veuillez vous connecter à nouveau pour avoir un autre." });
        }
        return res.status(401).json({ message: "Token invalide." });
    } 
}; 
 
 