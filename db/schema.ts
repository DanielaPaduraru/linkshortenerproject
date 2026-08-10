import { pgTable, integer, text, timestamp } from 'drizzle-orm/pg-core';

export const links = pgTable('links', {
  id: integer().generatedAlwaysAsIdentity().primaryKey(),
  slug: text().notNull().unique(),
  url: text().notNull(),
  // Clerk userId — never store passwords or PII
  userId: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

