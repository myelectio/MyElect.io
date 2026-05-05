export const ROLES = {
  VOTER: "voter",
  CLUB_ADMIN: "club_admin",
  SUPER_ADMIN: "super_admin",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export interface UserRole {
  role: Role;
  club_id: string | null;
}

export async function getUserRoles(_uid: string): Promise<UserRole[]> {
  // const db = getD1();
  // const result = await db
  // 	.prepare(`SELECT role, club_id FROM user_roles WHERE uid = ?`)
  // 	.bind(uid)
  // 	.all<UserRole>();
  // return result.results;
  //   return [];
  return ["1", "2", "3", "4", "5"].map((clubId) => ({
    role: ROLES.CLUB_ADMIN,
    club_id: clubId,
  }));
}

export function hasRole(userRoles: UserRole[], role: Role): boolean {
  return userRoles.some((r) => r.role === role);
}

export function isSuperAdmin(userRoles: UserRole[]): boolean {
  return hasRole(userRoles, ROLES.SUPER_ADMIN);
}

export function isClubAdmin(userRoles: UserRole[], clubId?: string): boolean {
  if (clubId) {
    return userRoles.some(
      (r) => r.role === ROLES.CLUB_ADMIN && r.club_id === clubId,
    );
  }
  return hasRole(userRoles, ROLES.CLUB_ADMIN);
}

export function isVoter(userRoles: UserRole[]): boolean {
  return hasRole(userRoles, ROLES.VOTER);
}

export function canManageElectionStatistics(
  userRoles: UserRole[],
  clubId: string,
): boolean {
  return isClubAdmin(userRoles, clubId);
}

// Super admin inherits all permissions
export function canManageClub(userRoles: UserRole[], clubId: string): boolean {
  return isSuperAdmin(userRoles) || isClubAdmin(userRoles, clubId);
}

export function canVote(userRoles: UserRole[]): boolean {
  return (
    isSuperAdmin(userRoles) || isClubAdmin(userRoles) || isVoter(userRoles)
  );
}
