import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core';

// This file serves as the schema definition for Drizzle ORM.
// For this standalone demo, no database connection is actively maintained,
// but the schema reflects the intended Postgres architecture.

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  stripeCustomerId: text('stripe_customer_id'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const metrics = pgTable('metrics', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  revenue: integer('revenue').default(0),
  activeUsers: integer('active_users').default(0),
  uptimePercentage: integer('uptime_percentage').default(100),
  updatedAt: timestamp('updated_at').defaultNow(),
});
