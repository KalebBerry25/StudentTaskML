import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("Student"),
});

export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  priority: text("priority").notNull(),
  duration: integer("duration").notNull(),
  dueDate: timestamp("due_date").notNull(),
  location: text("location"),
  description: text("description"),
  reminderEnabled: boolean("reminder_enabled").notNull().default(false),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const reminderSettings = pgTable("reminder_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique(),
  highPriorityDays: integer("high_priority_days").notNull().default(7),
  mediumPriorityDays: integer("medium_priority_days").notNull().default(3),
  lowPriorityDays: integer("low_priority_days").notNull().default(1),
  quietHoursEnabled: boolean("quiet_hours_enabled").notNull().default(false),
  quietHoursStart: text("quiet_hours_start").notNull().default("22:00"),
  quietHoursEnd: text("quiet_hours_end").notNull().default("07:00"),
  weekendModeEnabled: boolean("weekend_mode_enabled").notNull().default(false),
  soundTone: text("sound_tone").notNull().default("Default"),
  notificationStyle: text("notification_style").notNull().default("Desktop Popup"),
  reminderPrefix: text("reminder_prefix").notNull().default("Don't forget:"),
  urgentIndicator: text("urgent_indicator").notNull().default("URGENT:"),
  importantIndicator: text("important_indicator").notNull().default("Important:"),
  reminderIndicator: text("reminder_indicator").notNull().default("Reminder:"),
  motivationalEnding: text("motivational_ending").notNull().default("You've got this!"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
  role: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  userId: true,
  createdAt: true,
}).extend({
  dueDate: z.union([z.string(), z.date()]).transform((val) => 
    typeof val === "string" ? new Date(val) : val
  ),
});

export const insertReminderSettingsSchema = createInsertSchema(reminderSettings).omit({
  id: true,
  userId: true,
}).strict();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertReminderSettings = z.infer<typeof insertReminderSettingsSchema>;
export type ReminderSettings = typeof reminderSettings.$inferSelect;
