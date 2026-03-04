'use server'

import { adminAuth } from '@/lib/firebase-admin';
import { getD1 } from '@/lib/d1';
import { cookies } from 'next/headers';

export async function updateProfile({ fullName, studentId, faculty, yearOfStudy }) {
  const session = cookies().get('session')?.value;
  const decoded = await adminAuth.verifySessionCookie(session, true);

  const db = getD1();
  await db.prepare(`
    UPDATE users
    SET full_name = ?, student_id = ?, faculty = ?, year_of_study = ?, updated_at = CURRENT_TIMESTAMP
    WHERE uid = ?
  `).bind(fullName, studentId, faculty, yearOfStudy, decoded.uid).run();
}

export async function getProfile() {
  const session = cookies().get('session')?.value;
  const decoded = await adminAuth.verifySessionCookie(session, true);

  const db = getD1();
  return db.prepare(`
    SELECT uid, email, full_name, student_id, faculty, year_of_study
    FROM users WHERE uid = ?
  `).bind(decoded.uid).first();
}