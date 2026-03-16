import { db } from '../../config/db.js';
import { contacts } from '../../db/schema.js';
import { eq, and, or } from 'drizzle-orm';

export const findOneContact = async (userId, criteria) => {
    return await db.select().from(contacts).where(
        and(
            eq(contacts.userId, userId),
            or(
                eq(contacts.id, isNaN(criteria) ? -1 : parseInt(criteria)),
                eq(contacts.phoneNumber, criteria)
            )
        )
    );
};