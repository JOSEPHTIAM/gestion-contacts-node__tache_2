import { db } from '../../config/db.js';
import { contacts } from '../../db/schema.js';

export const insertContact = async (data) => {
    return await db.insert(contacts).values(data);
};