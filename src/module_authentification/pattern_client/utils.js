const loginAttempts = new Map();

export const handleLoginLock = (email) => {
    const now = Date.now();
    const limit = parseInt(process.env.MAX_ATTEMPTS);
    const lockTime = parseInt(process.env.LOCK_TIME) * 1000;

    if (!loginAttempts.has(email)) return { allowed: true };

    const attemptData = loginAttempts.get(email);

    if (attemptData.count >= limit) {
        const remaining = Math.ceil((attemptData.lockUntil - now) / 1000);
        if (remaining > 0) {
            return { allowed: false, message: `Vos 03 essais ont expiré, veuillez patienter ${remaining} secondes afin d'y relancer.` };
        } else {
            loginAttempts.delete(email); // Lock expiré
            return { allowed: true };
        }
    }
    return { allowed: true, remainingAttempts: limit - attemptData.count };
};

export const recordAttempt = (email, success) => {
    if (success) return loginAttempts.delete(email);
    
    const data = loginAttempts.get(email) || { count: 0 };
    data.count++;
    if (data.count >= 3) data.lockUntil = Date.now() + (parseInt(process.env.LOCK_TIME) * 1000);
    loginAttempts.set(email, data);
};