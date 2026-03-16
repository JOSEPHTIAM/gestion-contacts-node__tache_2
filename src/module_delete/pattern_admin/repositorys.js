import { db } from '../../config/db.js';
import { countries, contacts } from '../../db/schema.js';
import { eq } from 'drizzle-orm';

export const deleteCountryRepo = async (id) => {
    return await db.delete(countries).where(eq(countries.id, id));
};

export const deleteUserContactRepo = async (contactId) => {
    return await db.delete(contacts).where(eq(contacts.id, contactId));
};