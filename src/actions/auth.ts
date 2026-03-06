"use server";

import { adminAuth } from "@/lib/firebase-admin";
import { getD1 } from "@/lib/d1";
import { cookies } from "next/headers";

const ALLOWED_DOMAINS = ["monash.edu", "student.monash.edu"];

export async function createSession(idToken: string) {
  const decoded = await adminAuth.verifyIdToken(idToken);

  // Validate domain
  const domain = decoded.email.split("@")[1];
  if (!ALLOWED_DOMAINS.includes(domain)) {
    throw new Error(
      "Only @monash.edu or @student.monash.edu accounts are allowed.",
    );
  }

  // const db = getD1();

  // // Upsert user
  // await db
  //   .prepare(
  //     `
  //   INSERT INTO users (uid, email, full_name)
  //   VALUES (?, ?, ?)
  //   ON CONFLICT (uid) DO NOTHING
  // `,
  //   )
  //   .bind(decoded.uid, decoded.email, decoded.name ?? null)
  //   .run();

  // // Assign voter role if first time
  // const existing = await db
  //   .prepare(
  //     `
  //   SELECT role FROM user_roles WHERE uid = ?
  // `,
  //   )
  //   .bind(decoded.uid)
  //   .all();

  // if (existing.results.length === 0) {
  //   await db
  //     .prepare(
  //       `
  //     INSERT INTO user_roles (uid, role) VALUES (?, 'voter')
  //   `,
  //     )
  //     .bind(decoded.uid)
  //     .run();
  // }

  // Create session cookie
  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  const sessionCookie = await adminAuth.createSessionCookie(idToken, {
    expiresIn,
  });

  (await cookies()).set("session", sessionCookie, {
    httpOnly: true,
    secure: true,
    maxAge: expiresIn,
    path: "/",
  });
}

export async function destroySession() {
  (await cookies()).delete("session");
}
