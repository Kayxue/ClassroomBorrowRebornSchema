CREATE TYPE "Roles" AS ENUM('Admin', 'Teacher');--> statement-breakpoint
CREATE TABLE "borrowing" (
	"id" varchar(21) PRIMARY KEY,
	"userId" varchar(21) NOT NULL,
	"startTime" date NOT NULL,
	"endTime" date,
	"from" integer NOT NULL,
	"to" integer NOT NULL,
	"classroomId" varchar(21) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "classroom" (
	"id" varchar(21) PRIMARY KEY,
	"name" text NOT NULL UNIQUE,
	"place" text NOT NULL,
	"description" text NOT NULL,
	"addedTime" timestamp NOT NULL,
	"updatedTime" timestamp NOT NULL,
	"pictures" bytea[]
);
--> statement-breakpoint
CREATE TABLE "department" (
	"id" varchar(21) PRIMARY KEY,
	"name" varchar(256) NOT NULL UNIQUE,
	"description" text NOT NULL,
	"location" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" varchar(21) PRIMARY KEY,
	"username" text NOT NULL UNIQUE,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"departmentId" varchar(21) NOT NULL,
	"job" text NOT NULL,
	"extension" text NOT NULL,
	"role" "Roles" NOT NULL,
	"avatar" bytea
);
--> statement-breakpoint
ALTER TABLE "borrowing" ADD CONSTRAINT "borrowing_userId_user_id_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "borrowing" ADD CONSTRAINT "borrowing_classroomId_classroom_id_fkey" FOREIGN KEY ("classroomId") REFERENCES "classroom"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_departmentId_department_id_fkey" FOREIGN KEY ("departmentId") REFERENCES "department"("id") ON DELETE CASCADE;