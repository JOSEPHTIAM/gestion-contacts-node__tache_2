import { z } from 'zod';
import dotenv from 'dotenv';
dotenv.config();

const requiredPhoneLength = parseInt(process.env.PHONE_LENGTH);

// Schéma Zod pour la création d'un contact (exemples de validations diverses)
const contactSchema = z.object({
  firstName: z.string().min(1, "Erreur ! Veuillez remplir le prénom du contact que vous avez manqué !"), // Chaîne non nulle
  lastName: z.string().min(1, "Erreur ! Veuillez remplir le nom du contact que vous avez manqué !"), // Chaîne non nulle
  phoneNumber: z.string().regex(new RegExp(`^\\d{${requiredPhoneLength}}$`), `Le numéro de téléphone doit contenir exactement ${requiredPhoneLength} chiffres.`), // Pattern numérique
  countryId: z.coerce.number().int().positive("Erreur ! Veuillez remplir l'identifiant du pays que vous avez manqué !") // Champ numérique positif
});

// Exemple supplémentaire : Schéma pour un contact étendu avec date et âge (pour démonstration)
const extendedContactSchema = z.object({
  firstName: z.string().min(1, "Prénom obligatoire"), // Chaîne non nulle
  lastName: z.string().min(1, "Nom obligatoire"), // Chaîne non nulle
  phoneNumber: z.string().regex(/^\d{9}$/, "Numéro de téléphone invalide"), // Pattern numérique
  countryId: z.coerce.number().int().positive("ID pays obligatoire"), // Numérique
  birthDate: z.string().date("Date de naissance invalide (format YYYY-MM-DD)"), // Date (comme chaîne ISO)
  age: z.coerce.number().int().min(0).max(150, "Âge entre 0 et 150"), // Numérique avec limites
  email: z.string().email().optional(), // Email valide, optionnel
  isActive: z.boolean().default(true) // Booléen
});

// Exemple pour recherche : critère de recherche
const searchSchema = z.object({
  criteria: z.string().min(1, "Critère de recherche obligatoire").max(100, "Critère trop long") // Chaîne avec longueur
});

export const validateContact = (data) => {
  try {
    contactSchema.parse(data);
    return null; // Validation réussie
  } catch (error) {
    return error.errors[0].message; // Retourne le premier message d'erreur
  }
};

// Fonction exemple pour validation étendue (non utilisée dans le code actuel, pour démonstration)
export const validateExtendedContact = (data) => {
  try {
    extendedContactSchema.parse(data);
    return null;
  } catch (error) {
    return error.errors[0].message;
  }
};

// Fonction exemple pour validation de recherche
export const validateSearch = (data) => {
  try {
    searchSchema.parse(data);
    return null;
  } catch (error) {
    return error.errors[0].message;
  }
};