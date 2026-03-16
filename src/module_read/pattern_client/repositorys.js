import { db } from '../../config/db.js';
import { contacts } from '../../db/schema.js';
import { eq, and, or } from 'drizzle-orm';

export const getMyContacts = async (userId) => {
    return await db.select().from(contacts).where(eq(contacts.userId, userId));
};

export const getContactDetail = async (userId, searchParam) => {
    // Recherche soit par ID, soit par Numéro de téléphone
    return await db.select().from(contacts).where(
        and(
            eq(contacts.userId, userId),
            or(
                eq(contacts.id, isNaN(searchParam) ? -1 : parseInt(searchParam)),
                eq(contacts.phoneNumber, searchParam)
            )
        )
    );
};