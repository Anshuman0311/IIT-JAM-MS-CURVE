import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const desks = sqliteTable("study_sync", {
  id: text("id").primaryKey(),
  revision: integer("revision").notNull(),
  sealed: text("sealed").notNull(),
  invitation: text("invitation").unique(),
  envelope: text("envelope"),
  expires: integer("expires"),
});