import { defineRelations } from "drizzle-orm";
import {
	bytea,
	date,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { nanoid } from "nanoid";

export const role = pgEnum("Roles", ["Admin", "Teacher"])

export const user = pgTable("user", {
	id: varchar("id", { length: 21 })
		.primaryKey(),
	username: text("username").unique().notNull(),
	email: text("email").notNull(),
	password: text("password").notNull(),
	departmentId: varchar("departmentId", { length: 21 })
		.notNull()
		.references(() => department.id, { onDelete: "cascade" }),
	job: text("job").notNull(),
	extension: text("extension").notNull(),
	role: role("role").notNull(),
	avatar: bytea("avatar"),
});

export const classroom = pgTable("classroom", {
	id: varchar("id", { length: 21 })
		.primaryKey(),
	name: text("name").unique().notNull(),
	place: text("place").notNull(),
	description: text("description").notNull(),
	addedTime: timestamp("addedTime", { mode: "date" }).notNull(),
	updatedTime: timestamp("updatedTime", { mode: "date" }).notNull(),
	pictures: bytea("pictures").array()
});

export const borrowing = pgTable("borrowing", {
	id: varchar("id", { length: 21 })
		.$defaultFn(() => nanoid())
		.primaryKey(),
	userId: varchar("userId", { length: 21 })
		.notNull()
		.references(() => user.id, { onDelete: "cascade" }),
	startTime: date("startTime").notNull(),
	endTime: date("endTime"),
	from: integer("from").notNull(),
	to: integer("to").notNull(),
	classroomId: varchar("classroomId", { length: 21 })
		.notNull()
		.references(() => classroom.id, { onDelete: "cascade" }),
});

export const department = pgTable("department", {
	id: varchar("id", { length: 21 })
		.$defaultFn(() => nanoid())
		.primaryKey(),
	name: varchar("name", { length: 256 }).unique().notNull(),
	description: text("description").notNull(),
	location: text("location").notNull(),
});

export const departmentUserRelation = defineRelations({ department, user }, ({ one, many, department, user }) => ({
	department: {
		members: many.user()
	},
	user: {
		department: one.department({
			from: user.departmentId,
			to: department.id
		})
	}
}))

export const userBorrowingRelation = defineRelations({ user, borrowing }, ({ many, one, user, borrowing }) => ({
	user: {
		borrows: many.borrowing()
	},
	borrowing: {
		user: one.user({
			from: borrowing.userId,
			to: user.id
		})
	}
}))

export const classroomBorrowingRelations = defineRelations({ classroom, borrowing }, ({ many, one, borrowing, classroom }) => ({
	classroom: {
		borrows: many.borrowing()
	},
	borrowing: {
		classroom: one.classroom({
			from: borrowing.classroomId,
			to: classroom.id
		})
	}
}))