// ── elynn-baileys: sessionGuard ───────────────────────────────────────────────
// Fitur keamanan opsional — lock session ke IP server pertama kali connect
// Cara pakai:
//   import { sessionGuard } from 'elynn-baileys'
//   sessionGuard()  ← aktifkan sebelum makeWASocket
//
// Kalau tidak dipanggil → tidak ada proteksi (default)
// ─────────────────────────────────────────────────────────────────────────────

import { readFile, writeFile } from 'fs/promises';
import { createHash } from 'crypto';
import https from 'https';
import path from 'path';

const GUARD_FILE = '.elynn_guard';
let _guardActive = false;

// ── Ambil IP publik server ────────────────────────────────────────────────────
function getPublicIP() {
  return new Promise((resolve) => {
    const req = https.get('https://api.ipify.org?format=text', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data.trim()));
    });
    req.on('error', () => {
      // Fallback: pakai hostname jika gagal ambil IP publik
      import('os').then(os => resolve(os.hostname()));
    });
    req.setTimeout(5000, () => {
      req.destroy();
      import('os').then(os => resolve(os.hostname()));
    });
  });
}

// ── Hash IP biar gak tersimpan plaintext ─────────────────────────────────────
function hashIP(ip) {
  return createHash('sha256').update(ip + 'elynn-guard-salt-2025').digest('hex');
}

// ── Baca guard file ───────────────────────────────────────────────────────────
async function readGuard(guardPath) {
  try {
    const raw = await readFile(guardPath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// ── Tulis guard file ──────────────────────────────────────────────────────────
async function writeGuard(guardPath, data) {
  await writeFile(guardPath, JSON.stringify(data, null, 2));
}

// ── sessionGuard: fungsi utama yang dipanggil user ───────────────────────────
export async function sessionGuard(options = {}) {
  const {
    sessionFile = './auth_state.json',   // path session WA
    onBlock = null,                       // callback kalau diblok
    silent = false,                       // sembunyikan log
  } = options;

  _guardActive = true;

  const guardPath = path.resolve(
    path.dirname(path.resolve(sessionFile)),
    GUARD_FILE
  );

  const log = (...args) => {
    if (!silent) console.log('[ ✦ ] ELYNN GUARD:', ...args);
  };

  log('Mengaktifkan proteksi session...');

  // Ambil IP sekarang
  const currentIP = await getPublicIP();
  const currentHash = hashIP(currentIP);

  log(`IP Server: ${currentIP}`);

  // Baca guard file lama
  const existing = await readGuard(guardPath);

  if (!existing) {
    // Pertama kali → simpan IP hash
    await writeGuard(guardPath, {
      ipHash: currentHash,
      createdAt: new Date().toISOString(),
      version: '1.0.0',
    });
    log('Session terdaftar di server ini ✅');
    return true;
  }

  // Cek apakah IP match
  if (existing.ipHash !== currentHash) {
    // IP beda → BLOCK
    const msg = `
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃   ⚠️  ELYNN GUARD — SESSION BLOCK  
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
  Session ini tidak bisa digunakan
  di server ini karena IP berbeda.

  Session hanya bisa berjalan di
  server tempat session dibuat.

  Jika ini server kamu sendiri,
  hapus file: ${GUARD_FILE}
  lalu jalankan ulang bot.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    console.error(msg);

    if (typeof onBlock === 'function') {
      await onBlock({ currentIP, guardPath });
    }

    process.exit(1); // Paksa stop bot
  }

  log('IP cocok, session aman ✅');
  return true;
}

// ── isGuardActive: cek apakah guard aktif ────────────────────────────────────
export function isGuardActive() {
  return _guardActive;
}

// ── resetGuard: hapus guard file (kalau mau pindah server secara sah) ────────
export async function resetGuard(sessionFile = './auth_state.json') {
  const guardPath = path.resolve(
    path.dirname(path.resolve(sessionFile)),
    GUARD_FILE
  );
  try {
    const { unlink } = await import('fs/promises');
    await unlink(guardPath);
    console.log('[ ✦ ] ELYNN GUARD: Guard direset, silakan jalankan ulang bot.');
    return true;
  } catch {
    return false;
  }
}
