import { db } from '../../config/db.js';
import { countries, contacts, users } from '../../db/schema.js';
import { eq } from 'drizzle-orm';

export const getAllCountries = async () => {
    return await db.select().from(countries);
};

export const getCountryById = async (id) => {
    const res = await db.select().from(countries).where(eq(countries.id, id));
    return res[0];
};

export const getAllUsersContacts = async () => {
    // Jointure pour voir à quel utilisateur appartient chaque contact
    return await db.select({
        id: contacts.id,
        firstName: contacts.firstName,
        lastName: contacts.lastName,
        phoneNumber: contacts.phoneNumber,
        owner: users.firstName
    })
    .from(contacts)
    .leftJoin(users, eq(contacts.userId, users.id));
};