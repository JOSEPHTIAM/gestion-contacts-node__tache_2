import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as repo from './repositorys.js';
import { logOTP } from './job.js';

export const authService = {
    // 1. REGISTER
    register: async (data) => {
        const hashed = await bcrypt.hash(data.password, 10);
        const [result] = await repo.saveUser({ ...data, password: hashed });
        // Connexion directe : on génère le token immédiatement
        return jwt.sign({ id: result.insertId, version: 0 }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
    },

    // 2. LOGIN
    login: async (email, password) => {
        const user = await repo.findUserByEmail(email);
        if (!user) return null;
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) return null;
        return jwt.sign({ id: user.id, version: user.tokenVersion }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
    },

    // 3. FORGOT
    forgot: async (email) => {
        const user = await repo.findUserByEmail(email);
        if (!user) return false;
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        await repo.updateOTP(email, otp);
        logOTP(email, otp); // Affiche dans la console
        return true;
    },

    // 4. VALIDE_OTP
    valideOtp: async (otp) => {
        return await repo.findUserByOTP(otp);
    },

    // 5. RESET_PASSWORD
    resetPassword: async (otp, newPassword) => {
        const user = await repo.findUserByOTP(otp);
        if (!user) return false;
        const hashed = await bcrypt.hash(newPassword, 10);
        await repo.updatePassword(user.id, hashed);
        return true;
    },

    // 6. LOGOUT
    logout: async (userId) => {
        // On incrémente la version pour invalider tous les tokens existants
        return await repo.incrementTokenVersion(userId);
    }
};0