import { sql } from "drizzle-orm"
import {
  bigint,
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core"

export const user = pgTable('user', {
  id: text('id').primaryKey(), name: text('name').notNull(), email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false), image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(), updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
export const session = pgTable('session', {
  id: text('id').primaryKey(), expiresAt: timestamp('expiresAt').notNull(), token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(), updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'), userAgent: text('userAgent'), userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }),
})
export const account = pgTable('account', {
  id: text('id').primaryKey(), accountId: text('accountId').notNull(), providerId: text('providerId').notNull(),
  userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }), accessToken: text('accessToken'),
  refreshToken: text('refreshToken'), idToken: text('idToken'), accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'), scope: text('scope'), password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(), updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
export const verification = pgTable('verification', {
  id: text('id').primaryKey(), identifier: text('identifier').notNull(), value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(), createdAt: timestamp('createdAt').defaultNow(), updatedAt: timestamp('updatedAt').defaultNow(),
})

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()

export type HostingPlanCategory = "minecraft_amd" | "minecraft_performance" | "vps"
export type OrderStatus =
  | "pending_payment"
  | "pending_verification"
  | "approved"
  | "rejected"
  | "provisioning"
  | "provisioned"
  | "failed"
  | "cancelled"
export type PaymentStatus = "pending_verification" | "approved" | "rejected"
export type ProvisioningStatus = "waiting" | "processing" | "succeeded" | "failed"

export const customerProfiles = pgTable("customer_profiles", {
  userId: text("user_id").primaryKey(),
  displayName: text("display_name").notNull().default(""),
  supportDiscordId: text("support_discord_id"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

export const hostingPlans = pgTable("hosting_plans", {
  id: text("id").primaryKey(),
  category: text("category").$type<HostingPlanCategory>().notNull(),
  displayName: text("display_name").notNull(),
  priceInr: integer("price_inr").notNull(),
  ramMb: integer("ram_mb"),
  cpuPercent: integer("cpu_percent"),
  diskMb: integer("disk_mb"),
  processor: text("processor"),
  locationKey: text("location_key"),
  enabled: boolean("enabled").notNull().default(true),
  specifications: jsonb("specifications").$type<Record<string, unknown>>().notNull().default({}),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    planId: text("plan_id").notNull(),
    status: text("status").$type<OrderStatus>().notNull().default("pending_payment"),
    amountInr: integer("amount_inr").notNull(),
    idempotencyKey: text("idempotency_key").notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("orders_idempotency_key_unique").on(table.idempotencyKey),
    index("orders_user_created_idx").on(table.userId, table.createdAt),
  ],
)

export const payments = pgTable(
  "payments",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id").notNull(),
    userId: text("user_id").notNull(),
    amountInr: integer("amount_inr").notNull(),
    utr: text("utr"),
    screenshotPathname: text("screenshot_pathname"),
    status: text("status").$type<PaymentStatus>().notNull().default("pending_verification"),
    verifiedByUserId: text("verified_by_user_id"),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    rejectionReason: text("rejection_reason"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("payments_utr_unique_lower")
      .on(sql`lower(${table.utr})`)
      .where(sql`${table.utr} is not null`),
    index("payments_user_created_idx").on(table.userId, table.createdAt),
  ],
)

export const pterodactylUserLinks = pgTable("pterodactyl_user_links", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  panelUserId: bigint("panel_user_id", { mode: "number" }).notNull().unique(),
  panelEmail: text("panel_email").notNull(),
  linkedAt: timestamp("linked_at", { withTimezone: true }).notNull().defaultNow(),
})

export const hostingServers = pgTable(
  "hosting_servers",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    orderId: text("order_id").notNull().unique(),
    planId: text("plan_id").notNull(),
    pterodactylServerId: bigint("pterodactyl_server_id", { mode: "number" }).unique(),
    pterodactylIdentifier: text("pterodactyl_identifier").unique(),
    serverName: text("server_name").notNull(),
    status: text("status").notNull().default("provisioning"),
    nodeId: integer("node_id"),
    allocationId: integer("allocation_id"),
    address: text("address"),
    port: integer("port"),
    memoryMb: integer("memory_mb").notNull(),
    cpuPercent: integer("cpu_percent").notNull(),
    diskMb: integer("disk_mb").notNull(),
    locationLabel: text("location_label"),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("hosting_servers_user_status_idx").on(table.userId, table.status)],
)

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    serverId: text("server_id").notNull(),
    planId: text("plan_id").notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    gracePeriodDays: integer("grace_period_days").notNull().default(0),
    status: text("status").notNull().default("active"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("subscriptions_user_status_idx").on(table.userId, table.status)],
)

export const provisioningJobs = pgTable(
  "provisioning_jobs",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    orderId: text("order_id").notNull().unique(),
    idempotencyKey: text("idempotency_key").notNull().unique(),
    status: text("status").$type<ProvisioningStatus>().notNull().default("waiting"),
    attempts: integer("attempts").notNull().default(0),
    lastError: text("last_error"),
    pterodactylServerId: bigint("pterodactyl_server_id", { mode: "number" }),
    startedAt: timestamp("started_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("provisioning_jobs_status_updated_idx").on(table.status, table.updatedAt)],
)

export const adminActivityLogs = pgTable(
  "admin_activity_logs",
  {
    id: text("id").primaryKey(),
    actorUserId: text("actor_user_id").notNull(),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id"),
    details: jsonb("details").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: createdAt(),
  },
)

export const referralClaims = pgTable(
  "referral_claims",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    milestoneId: text("milestone_id").notNull(),
    status: text("status").notNull().default("pending"),
    evidence: jsonb("evidence").$type<Record<string, unknown>>().notNull().default({}),
    reward: jsonb("reward").$type<Record<string, unknown>>().notNull().default({}),
    reviewedByUserId: text("reviewed_by_user_id"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("referral_claims_user_milestone_unique").on(table.userId, table.milestoneId),
    index("referral_claims_user_status_idx").on(table.userId, table.status),
  ],
)

export const appSettings = pgTable("app_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").$type<Record<string, unknown>>().notNull(),
  updatedByUserId: text("updated_by_user_id"),
  updatedAt: updatedAt(),
})

export const panelNodeMappings = pgTable("panel_node_mappings", {
  id: text("id").primaryKey(),
  planCategory: text("plan_category").$type<HostingPlanCategory>().notNull(),
  locationKey: text("location_key").notNull(),
  pterodactylNodeId: integer("pterodactyl_node_id").notNull(),
  processorLabel: text("processor_label").notNull(),
  priority: integer("priority").notNull().default(0),
  enabled: boolean("enabled").notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
})
