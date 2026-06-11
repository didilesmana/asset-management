import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

// ─────────────────────────────────────────
// LOCATIONS
// Stores physical office / warehouse locations.
// Extracted from USERS and ASSETS to eliminate
// repeated text values (1NF) and transitive
// dependency department → location (3NF).
// ─────────────────────────────────────────
export const locations = sqliteTable('locations', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  address: text('address')
})

// ─────────────────────────────────────────
// DEPARTMENTS
// Extracted from USERS.department to resolve
// the transitive dependency department → location_id (3NF).
// Each department has a default office location.
// ─────────────────────────────────────────
export const departments = sqliteTable('departments', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  defaultLocationId: integer('default_location_id').references(() => locations.id)
})

// ─────────────────────────────────────────
// STATUS_TYPES
// Extracted from STATUS_LABELS to resolve the
// transitive dependency type → color (3NF).
// Defines the life-cycle type and its canonical
// display color.
// ─────────────────────────────────────────
export const statusTypes = sqliteTable('status_types', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  typeName: text('type_name').notNull().unique(), // 'deployable' | 'pending' | 'archived' | 'broken'
  defaultColor: text('default_color').notNull().$default(() => '#000000')
})

// ─────────────────────────────────────────
// STATUS_LABELS
// Named labels for asset statuses. References
// STATUS_TYPES so that color is determined by type,
// not stored redundantly per label (3NF).
// ─────────────────────────────────────────
export const statusLabels = sqliteTable('status_labels', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  color: text('color').notNull().$default(() => '#000000'), // can override the type default
  statusTypeId: integer('status_type_id').references(() => statusTypes.id)
})

// ─────────────────────────────────────────
// CATEGORIES
// Groups assets by kind. Unchanged — already in
// 3NF in the original schema.
// ─────────────────────────────────────────
export const categories = sqliteTable('categories', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type').notNull() // 'asset' | 'accessory' | 'consumable' | 'component'
})

// ─────────────────────────────────────────
// USERS
// Staff members. Now references DEPARTMENTS and
// LOCATIONS via FKs instead of storing raw text
// strings (1NF fix, 3NF fix).
// ─────────────────────────────────────────
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  departmentId: integer('department_id').references(() => departments.id),
  locationId: integer('location_id').references(() => locations.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date())
})

// ─────────────────────────────────────────
// ASSETS
// Core asset registry. Location is now a FK to
// LOCATIONS (1NF fix). Checkout columns removed —
// moved to ASSET_CHECKOUTS for history tracking
// (1NF fix).
// ─────────────────────────────────────────
export const assets = sqliteTable('assets', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  assetTag: text('asset_tag').notNull().unique(),
  model: text('model'),
  serial: text('serial'),
  statusId: integer('status_id').references(() => statusLabels.id),
  categoryId: integer('category_id').references(() => categories.id),
  locationId: integer('location_id').references(() => locations.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date())
})

// ─────────────────────────────────────────
// ASSET_CHECKOUTS
// Tracks the full history of asset check-out /
// check-in events. Extracted from ASSETS to resolve
// the 1NF violation where only one checkout could
// be recorded per asset. NULL checked_in_at means
// the asset is currently checked out.
// ─────────────────────────────────────────
export const assetCheckouts = sqliteTable('asset_checkouts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  assetId: integer('asset_id').notNull().references(() => assets.id),
  userId: integer('user_id').notNull().references(() => users.id),
  checkedOutAt: integer('checked_out_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  checkedInAt: integer('checked_in_at', { mode: 'timestamp' }) // NULL = currently checked out
})
