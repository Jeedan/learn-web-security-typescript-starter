import type { CookieOptions, Response } from "express";

const SESSION_COOKIE_NAME = "session_id";

const sessionCookieOptions = {
	path: "/",
} satisfies CookieOptions;

type CookieSession = {
	token: string;
	expires_at: string;
};

// TODO: reread through this file
// to see how session cookies work again
export function setSessionCookie(
	response: Response,
	session: CookieSession,
): void {
	response.cookie(SESSION_COOKIE_NAME, session.token, {
		...sessionCookieOptions,
		expires: new Date(session.expires_at),
	});
}

export function clearSessionCookie(response: Response): void {
	response.clearCookie(SESSION_COOKIE_NAME, sessionCookieOptions);
}
