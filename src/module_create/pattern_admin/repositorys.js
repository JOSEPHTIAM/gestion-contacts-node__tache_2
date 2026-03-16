import { db } from '../../config/db.js';
import { users } from '../../db/schema.js';

export const insertAdmin = async (data) => {
    return await db.insert(users).values({ ...data, role: 'admin' });
};