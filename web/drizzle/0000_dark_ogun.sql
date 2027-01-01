CREATE TABLE `study_sync` (
	`id` text PRIMARY KEY NOT NULL,
	`revision` integer NOT NULL,
	`sealed` text NOT NULL,
	`invitation` text,
	`envelope` text,
	`expires` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `study_sync_invitation_unique` ON `study_sync` (`invitation`);