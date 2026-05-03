const SESSION = 'stockAdminSession';
const DISPLAY = 'stockAdminDisplayName';
/** Girişte kullanılan kullanıcı adı (profil ekranında API şifre değişimi için). */
const LOGIN_USER = 'stockAdminLoginUser';

export function hasActiveStockSession(): boolean {
  try {
    return (
      sessionStorage.getItem(SESSION) === '1' ||
      localStorage.getItem(SESSION) === '1'
    );
  } catch {
    return false;
  }
}

export function readStockDisplayName(): string | null {
  try {
    return sessionStorage.getItem(DISPLAY) ?? localStorage.getItem(DISPLAY);
  } catch {
    return null;
  }
}

export function readStockLoginUserName(): string | null {
  try {
    const v = sessionStorage.getItem(LOGIN_USER) ?? localStorage.getItem(LOGIN_USER);
    return v && v.trim().length > 0 ? v.trim() : null;
  } catch {
    return null;
  }
}

export function persistStockSession(
  displayName: string,
  rememberMe: boolean,
  loginUserName: string,
): void {
  try {
    sessionStorage.setItem(SESSION, '1');
    sessionStorage.setItem(DISPLAY, displayName);
    sessionStorage.setItem(LOGIN_USER, loginUserName.trim());
    if (rememberMe) {
      localStorage.setItem(SESSION, '1');
      localStorage.setItem(DISPLAY, displayName);
      localStorage.setItem(LOGIN_USER, loginUserName.trim());
    } else {
      localStorage.removeItem(SESSION);
      localStorage.removeItem(DISPLAY);
      localStorage.removeItem(LOGIN_USER);
    }
  } catch {
    /* ignore */
  }
}

export function clearStockSession(): void {
  try {
    sessionStorage.removeItem(SESSION);
    sessionStorage.removeItem(DISPLAY);
    sessionStorage.removeItem(LOGIN_USER);
    localStorage.removeItem(SESSION);
    localStorage.removeItem(DISPLAY);
    localStorage.removeItem(LOGIN_USER);
  } catch {
    /* ignore */
  }
}
