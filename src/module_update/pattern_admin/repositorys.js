import { db } from '../../config/db.js';
import { countries } from '../../db/schema.js';
import { eq } from 'drizzle-orm';

export const updateCountryRepo = async (countryId, newData) => {
    return await db.update(countries).set(newData).where(eq(countries.id, countryId));
};