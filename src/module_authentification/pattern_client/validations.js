import { z } from 'zod';
import dotenv from 'dotenv';
dotenv.config();

const minPass = parseInt(process.env.MIN_PASSWORD);

// Schéma Zod pour l'inscription
const signupSchema = z.object({
  firstName: z.string().min(1, "Erreur ! Veuillez remplir le prénom que vous avez manqué !"),
  lastName: z.string().min(1, "Erreur ! Veuillez remplir le nom que vous avez manqué !"),
  email: z.string().email("Erreur ! L'email doit être valide et obligatoire !"),
  password: z.string().min(minPass, `Erreur ! Le mot de passe doit contenir au moins ${minPass} caractères.`)
});

// Schéma Zod pour la connexion
const loginSchema = z.object({
  email: z.string().email("Erreur ! Veuillez fournir un email valide pour vous connecter !"),
  password: z.string().min(1, "Erreur ! Veuillez remplir le mot de passe pour vous connecter !")
});

// Schéma Zod pour mot de passe oublié
const forgotPasswordSchema = z.object({
  email: z.string().email("Erreur ! Veuillez fournir un email valide !")
});

// Schéma Zod pour réinitialisation du mot de passe
const resetPasswordSchema = z.object({
  otp: z.string().min(1, "Erreur ! Veuillez remplir le code OTP que vous avez reçu !"),
  newPassword: z.string().min(minPass, `Erreur ! Le nouveau mot de passe doit contenir au moins ${minPass} caractères.`)
});

export const validateSignup = (data) => {
  try {
    signupSchema.parse(data);
    return null; // Validation réussie
  } catch (error) {
    return error.errors[0].message; // Retourne le premier message d'erreur
  }
};

export const validateLogin = (data) => {
  try {
    loginSchema.parse(data);
    return null;
  } catch (error) {
    return error.errors[0].message;
  }
};

export const validateForgotPassword = (data) => {
  try {
    forgotPasswordSchema.parse(data);
    return null;
  } catch (error) {
    return error.errors[0].message;
  }
};

export const validateResetPassword = (data) => {
  try {
    resetPasswordSchema.parse(data);
    return null;
  } catch (error) {
    return error.errors[0].message;
  }
};


