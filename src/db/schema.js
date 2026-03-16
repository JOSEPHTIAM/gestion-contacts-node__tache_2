import { mysqlTable, int, varchar, mysqlEnum, timestamp } from 'drizzle-orm/mysql-core';
import { sql } from 'drizzle-orm';

// Table des Utilisateurs
export const users = mysqlTable('users', {
  id: int('id').primaryKey().autoincrement(),
  firstName: varchar('first_name', { length: 50 }).notNull(),
  lastName: varchar('last_name', { length: 50 }).notNull(),
  email: varchar('email', { length: 100 }).unique().notNull(),
  password: varchar('password', { length: 255 }).notNull(),
  role: mysqlEnum('role', ['client', 'admin']).default('client'),
  otp: varchar('otp', { length: 4 }),
  tokenVersion: int('token_version').default(0),
  
  // Attributs de traçabilité
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

// Table des Pays
export const countries = mysqlTable('countries', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 100 }).notNull(),
  isoCode: varchar('iso_code', { length: 10 }).notNull(),
  phoneCode: varchar('phone_code', { length: 10 }).notNull(),
  
  // Attributs de traçabilité
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

// Table des Contacts
export const contacts = mysqlTable('contacts', {
  id: int('id').primaryKey().autoincrement(),
  firstName: varchar('first_name', { length: 50 }).notNull(),
  lastName: varchar('last_name', { length: 50 }).notNull(),
  phoneNumber: varchar('phone_number', { length: 20 }).notNull(),
  userId: int('user_id').references(() => users.id),
  countryId: int('country_id').references(() => countries.id),
  
  // Attributs de traçabilité
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});