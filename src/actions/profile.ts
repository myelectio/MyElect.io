"use server";

import { getD1 } from "@/lib/d1";
import { getServerAuth } from "@/lib/firebase/server-app";

export async function updateProfile({
	fullName,
	studentId,
	faculty,
	yearOfStudy,
}: any) {
	const { currentUser } = await getServerAuth();
	if (!currentUser) throw new Error();

	const db = getD1();
	await db
		.prepare(`
    UPDATE users
    SET full_name = ?, student_id = ?, faculty = ?, year_of_study = ?, updated_at = CURRENT_TIMESTAMP
    WHERE uid = ?
  `)
		.bind(fullName, studentId, faculty, yearOfStudy, currentUser.uid)
		.run();
}

export async function getProfile() {
	const { currentUser } = await getServerAuth();
	if (!currentUser) throw new Error();

	const db = getD1();
	return db
		.prepare(`
    SELECT uid, email, full_name, student_id, faculty, year_of_study
    FROM users WHERE uid = ?
  `)
		.bind(currentUser.uid)
		.first();
}
