import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

export type EstimateStatus = 'new' | 'contacted' | 'quoted' | 'scheduled' | 'archived';

export interface EstimatePhotoRecord {
  id: number;
  estimateId: number;
  storedFilename: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
}

export interface EstimateRecord {
  id: number;
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: 'standard' | 'soon' | 'emergency';
  preferredContact: 'phone' | 'email';
  message: string;
  status: EstimateStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
  photos: EstimatePhotoRecord[];
}

export interface EstimateStats {
  total: number;
  newCount: number;
  contactedCount: number;
  quotedCount: number;
  scheduledCount: number;
  archivedCount: number;
  emergencyCount: number;
}

const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'data', 'alphateam.db');

function resolveDatabasePath(): string {
  const configured = (process.env.DATABASE_PATH || '').trim();
  if (!configured) return DEFAULT_DB_PATH;
  return path.resolve(process.cwd(), configured);
}

const DB_FILE = resolveDatabasePath();
fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });

const db = new Database(DB_FILE);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS estimates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT NOT NULL DEFAULT '',
    service TEXT NOT NULL DEFAULT '',
    urgency TEXT NOT NULL DEFAULT 'standard',
    preferred_contact TEXT NOT NULL DEFAULT 'phone',
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    internal_notes TEXT NOT NULL DEFAULT '',
    ip_hash TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_estimates_status_created
    ON estimates(status, created_at DESC);

  CREATE TABLE IF NOT EXISTS estimate_photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    estimate_id INTEGER NOT NULL,
    stored_filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (estimate_id) REFERENCES estimates(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS admin_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS password_resets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at INTEGER NOT NULL,
    used_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_password_resets_hash
    ON password_resets(token_hash);
`);

interface EstimateRow {
  id: number;
  reference_code: string;
  full_name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: 'standard' | 'soon' | 'emergency';
  preferred_contact: 'phone' | 'email';
  message: string;
  status: EstimateStatus;
  internal_notes: string;
  created_at: string;
  updated_at: string;
}

interface PhotoRow {
  id: number;
  estimate_id: number;
  stored_filename: string;
  original_name: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
}

function mapPhotoRow(row: PhotoRow): EstimatePhotoRecord {
  return {
    id: row.id,
    estimateId: row.estimate_id,
    storedFilename: row.stored_filename,
    originalName: row.original_name,
    mimeType: row.mime_type,
    sizeBytes: row.size_bytes,
    createdAt: row.created_at,
  };
}

function mapEstimateRow(row: EstimateRow, photos: EstimatePhotoRecord[]): EstimateRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    phone: row.phone,
    email: row.email,
    city: row.city,
    service: row.service,
    urgency: row.urgency,
    preferredContact: row.preferred_contact,
    message: row.message,
    status: row.status,
    internalNotes: row.internal_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    photos,
  };
}

export interface CreateEstimateInput {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: 'standard' | 'soon' | 'emergency';
  preferredContact: 'phone' | 'email';
  message: string;
  ipHash: string;
  photos: Array<{
    storedFilename: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
  }>;
}

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `AT-${year}-${suffix}`;
}

const insertEstimateStmt = db.prepare(`
  INSERT INTO estimates (
    reference_code, full_name, phone, email, city, service,
    urgency, preferred_contact, message, status, internal_notes,
    ip_hash, created_at, updated_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?, ?)
`);

const insertPhotoStmt = db.prepare(`
  INSERT INTO estimate_photos (
    estimate_id, stored_filename, original_name, mime_type, size_bytes, created_at
  ) VALUES (?, ?, ?, ?, ?, ?)
`);

const createEstimateTxn = db.transaction((input: CreateEstimateInput) => {
  const now = new Date().toISOString();
  const referenceCode = generateReferenceCode();
  const result = insertEstimateStmt.run(
    referenceCode,
    input.fullName,
    input.phone,
    input.email,
    input.city,
    input.service,
    input.urgency,
    input.preferredContact,
    input.message,
    input.ipHash,
    now,
    now,
  );
  const estimateId = Number(result.lastInsertRowid);

  for (const photo of input.photos) {
    insertPhotoStmt.run(
      estimateId,
      photo.storedFilename,
      photo.originalName,
      photo.mimeType,
      photo.sizeBytes,
      now,
    );
  }

  return { estimateId, referenceCode, createdAt: now };
});

export function createEstimate(input: CreateEstimateInput): {
  estimateId: number;
  referenceCode: string;
  createdAt: string;
} {
  return createEstimateTxn(input);
}

const listAllEstimatesStmt = db.prepare(`
  SELECT id, reference_code, full_name, phone, email, city, service,
         urgency, preferred_contact, message, status, internal_notes,
         created_at, updated_at
  FROM estimates
  ORDER BY created_at DESC
`);

const listEstimatesByStatusStmt = db.prepare(`
  SELECT id, reference_code, full_name, phone, email, city, service,
         urgency, preferred_contact, message, status, internal_notes,
         created_at, updated_at
  FROM estimates
  WHERE status = ?
  ORDER BY created_at DESC
`);

const listPhotosByEstimateStmt = db.prepare(`
  SELECT id, estimate_id, stored_filename, original_name, mime_type, size_bytes, created_at
  FROM estimate_photos
  WHERE estimate_id = ?
  ORDER BY id ASC
`);

export function listEstimates(filters: {
  status?: EstimateStatus;
  search?: string;
}): EstimateRecord[] {
  const rows = (
    filters.status
      ? listEstimatesByStatusStmt.all(filters.status)
      : listAllEstimatesStmt.all()
  ) as EstimateRow[];

  const needle = (filters.search || '').trim().toLowerCase();
  const filteredRows = needle
    ? rows.filter(
        (r) =>
          r.reference_code.toLowerCase().includes(needle) ||
          r.full_name.toLowerCase().includes(needle) ||
          r.email.toLowerCase().includes(needle) ||
          r.phone.toLowerCase().includes(needle) ||
          r.city.toLowerCase().includes(needle) ||
          r.service.toLowerCase().includes(needle) ||
          r.message.toLowerCase().includes(needle),
      )
    : rows;

  return filteredRows.map((row) => {
    const photos = (listPhotosByEstimateStmt.all(row.id) as PhotoRow[]).map(mapPhotoRow);
    return mapEstimateRow(row, photos);
  });
}

const getEstimateByIdStmt = db.prepare(`
  SELECT id, reference_code, full_name, phone, email, city, service,
         urgency, preferred_contact, message, status, internal_notes,
         created_at, updated_at
  FROM estimates
  WHERE id = ?
`);

export function getEstimateById(id: number): EstimateRecord | null {
  const row = getEstimateByIdStmt.get(id) as EstimateRow | undefined;
  if (!row) return null;
  const photos = (listPhotosByEstimateStmt.all(row.id) as PhotoRow[]).map(mapPhotoRow);
  return mapEstimateRow(row, photos);
}

const updateEstimateStmt = db.prepare(`
  UPDATE estimates
  SET status = ?, internal_notes = ?, updated_at = ?
  WHERE id = ?
`);

export function updateEstimate(
  id: number,
  updates: { status?: EstimateStatus; internalNotes?: string },
): EstimateRecord | null {
  const existing = getEstimateById(id);
  if (!existing) return null;

  const nextStatus = updates.status ?? existing.status;
  const nextNotes = updates.internalNotes ?? existing.internalNotes;
  const now = new Date().toISOString();

  updateEstimateStmt.run(nextStatus, nextNotes, now, id);
  return getEstimateById(id);
}

const deleteEstimateStmt = db.prepare(`DELETE FROM estimates WHERE id = ?`);

export function deleteEstimate(id: number): EstimatePhotoRecord[] | null {
  const existing = getEstimateById(id);
  if (!existing) return null;
  deleteEstimateStmt.run(id);
  return existing.photos;
}

const statsStmt = db.prepare(`
  SELECT
    COUNT(*) AS total,
    SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS newCount,
    SUM(CASE WHEN status = 'contacted' THEN 1 ELSE 0 END) AS contactedCount,
    SUM(CASE WHEN status = 'quoted' THEN 1 ELSE 0 END) AS quotedCount,
    SUM(CASE WHEN status = 'scheduled' THEN 1 ELSE 0 END) AS scheduledCount,
    SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) AS archivedCount,
    SUM(CASE WHEN urgency = 'emergency' AND status != 'archived' THEN 1 ELSE 0 END) AS emergencyCount
  FROM estimates
`);

export function getAdminStats(): EstimateStats {
  const row = statsStmt.get() as Record<string, number | null>;
  return {
    total: row.total || 0,
    newCount: row.newCount || 0,
    contactedCount: row.contactedCount || 0,
    quotedCount: row.quotedCount || 0,
    scheduledCount: row.scheduledCount || 0,
    archivedCount: row.archivedCount || 0,
    emergencyCount: row.emergencyCount || 0,
  };
}

const getSettingStmt = db.prepare(`SELECT value FROM admin_settings WHERE key = ?`);
const insertInitialSettingStmt = db.prepare(`
  INSERT OR IGNORE INTO admin_settings (key, value, updated_at)
  VALUES (?, ?, ?)
`);
const upsertSettingStmt = db.prepare(`
  INSERT INTO admin_settings (key, value, updated_at)
  VALUES (?, ?, ?)
  ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
`);

export function getAdminPasswordHash(): string | null {
  const row = getSettingStmt.get('admin_password_hash') as { value: string } | undefined;
  return row ? row.value : null;
}

export function setInitialAdminPasswordHash(hash: string): boolean {
  const now = new Date().toISOString();
  const result = insertInitialSettingStmt.run('admin_password_hash', hash, now);
  return result.changes > 0;
}

export function getAdminTokenVersion(): number {
  const row = getSettingStmt.get('admin_token_version') as { value: string } | undefined;
  if (!row) return 1;
  const parsed = Number(row.value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

const rotatePasswordTxn = db.transaction((newHash: string) => {
  const now = new Date().toISOString();
  const nextVer = getAdminTokenVersion() + 1;
  upsertSettingStmt.run('admin_password_hash', newHash, now);
  upsertSettingStmt.run('admin_token_version', String(nextVer), now);
  return nextVer;
});

export function updateAdminPasswordAndRotateSessions(newHash: string): number {
  return rotatePasswordTxn(newHash);
}

const invalidateUnusedResetsStmt = db.prepare(`
  UPDATE password_resets
  SET used_at = ?
  WHERE used_at IS NULL
`);

const insertResetStmt = db.prepare(`
  INSERT INTO password_resets (token_hash, expires_at, used_at, created_at)
  VALUES (?, ?, NULL, ?)
`);

const consumeResetStmt = db.prepare(`
  UPDATE password_resets
  SET used_at = ?
  WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?
`);

const createResetTxn = db.transaction((tokenHash: string, expiresAtMs: number) => {
  const now = new Date().toISOString();
  invalidateUnusedResetsStmt.run(now);
  insertResetStmt.run(tokenHash, expiresAtMs, now);
});

export function createPasswordResetToken(tokenHash: string, ttlMs: number): void {
  createResetTxn(tokenHash, Date.now() + ttlMs);
}

const consumeResetAndUpdatePasswordTxn = db.transaction(
  (tokenHash: string, newPasswordHash: string): boolean => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const result = consumeResetStmt.run(nowIso, tokenHash, nowMs);
    if (result.changes !== 1) {
      return false;
    }
    const nextVer = getAdminTokenVersion() + 1;
    upsertSettingStmt.run('admin_password_hash', newPasswordHash, nowIso);
    upsertSettingStmt.run('admin_token_version', String(nextVer), nowIso);
    return true;
  },
);

export function consumeResetTokenAndUpdatePassword(
  tokenHash: string,
  newPasswordHash: string,
): boolean {
  return consumeResetAndUpdatePasswordTxn(tokenHash, newPasswordHash);
}
