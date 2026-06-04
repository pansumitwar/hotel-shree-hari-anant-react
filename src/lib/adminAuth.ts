const SESSION_KEY = "hotel-admin-session";

/** Static admin credentials — change before production deploy. */
export const ADMIN_USERNAME = "admin";
export const ADMIN_PASSWORD = "shreehari2024";

export function isAdminLoggedIn(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  return (
    username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD
  );
}

export function setAdminLoggedIn(): void {
  sessionStorage.setItem(SESSION_KEY, "1");
}

export function clearAdminSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}
