'use server'

import { adminAuth } from '@/lib/firebase-admin';
import { getD1 } from '@/lib/d1';
import { cookies } from 'next/headers';
import { isSuperAdmin, getUserRoles } from '@/lib/roles';

async function requireSuperAdmin(db) {
  const session = cookies().get('session')?.value;
  const decoded = await adminAuth.verifySessionCookie(session, true);
  const callerRoles = await getUserRoles(db, decoded.uid);

  if (!isSuperAdmin(callerRoles)) throw new Error('Unauthorized');
  return decoded.uid;
}

export async function assignRole({ targetUid, role, clubId }) {
  const db = getD1();
  const callerUid = await requireSuperAdmin(db);

  await db.prepare(`
    INSERT INTO user_roles (uid, role, club_id, granted_by)
    VALUES (?, ?, ?, ?)
    ON CONFLICT DO NOTHING
  `).bind(targetUid, role, clubId ?? null, callerUid).run();
}

export async function revokeRole({ targetUid, role, clubId }) {
  const db = getD1();
  await requireSuperAdmin(db);

  await db.prepare(`
    DELETE FROM user_roles WHERE uid = ? AND role = ? AND club_id IS ?
  `).bind(targetUid, role, clubId ?? null).run();
}

export async function listUsers() {
  const db = getD1();
  await requireSuperAdmin(db);

  return db.prepare(`
    SELECT u.uid, u.email, u.full_name, u.student_id, u.faculty,
           json_group_array(json_object('role', r.role, 'club_id', r.club_id)) as roles
    FROM users u
    LEFT JOIN user_roles r ON u.uid = r.uid
    GROUP BY u.uid
  `).all();
}