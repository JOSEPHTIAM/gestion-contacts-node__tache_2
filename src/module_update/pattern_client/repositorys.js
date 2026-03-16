import { db } from '../../config/db.js';
import { contacts } from '../../db/schema.js';
import { eq, and } from 'drizzle-orm';

export const updateContactRepo = async (userId, contactId, newData) => {
    return await db.update(contacts)
        .set(newData)
        .where(and(eq(contacts.id, contactId), eq(contacts.userId, userId)));
};