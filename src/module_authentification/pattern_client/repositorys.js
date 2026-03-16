import { db } from '../../config/db.js';
import { users } from '../../db/schema.js';
import { eq, sql } from 'drizzle-orm';

export const findUserByEmail = async (email) => {
    const res = await db.select().from(users).where(eq(users.email, email));
    return res[0];
};

export const saveUser = async (data) => {
    return await db.insert(users).values(data);
};

export const updateOTP = async (email, otp) => {
    return await db.update(users).set({ otp }).where(eq(users.email, email));
};

export const findUserByOTP = async (otp) => {
    const res = await db.select().from(users).where(eq(users.otp, otp));
    return res[0];
};

export const updatePassword = async (userId, hashedPassword) => {
    return await db.update(users).set({ password: hashedPassword }).where(eq(users.id, userId));
};

export const incrementTokenVersion = async (userId) => {
    return await db.update(users).set({ tokenVersion: sql`token_version + 1` }).where(eq(users.id, userId));
};