import { cookies } from 'next/headers';
import { adminAuth } from '@/lib/firebase-admin';
import { getUserRoles, isSuperAdmin } from '@/lib/roles';
import { getD1 } from '@/lib/d1';
import { redirect } from 'next/navigation';

export default async function SuperAdminPage() {
  const session = cookies().get('session')?.value;
  const decoded = await adminAuth.verifySessionCookie(session, true);

  const db = getD1();
  const roles = await getUserRoles(db, decoded.uid);

  if (!isSuperAdmin(roles)) redirect('/unauthorized');

  return <div>Super Admin Dashboard</div>;
}