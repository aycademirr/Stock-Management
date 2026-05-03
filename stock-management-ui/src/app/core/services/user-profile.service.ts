import { computed, Injectable, signal } from '@angular/core';

export interface UserProfile {
  displayName: string;
  email: string;
  password: string;
  avatarDataUrl: string | null;
}

const STORAGE_KEY = 'stockUserProfile';

function readSessionDisplay(): string | null {
  try {
    return (
      sessionStorage.getItem('stockAdminDisplayName') ??
      localStorage.getItem('stockAdminDisplayName')
    );
  } catch {
    return null;
  }
}

function defaultProfile(): UserProfile {
  return {
    displayName: readSessionDisplay() ?? 'Kullanıcı',
    email: '',
    password: '',
    avatarDataUrl: null,
  };
}

@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private readonly profileSignal = signal<UserProfile>(this.loadFromStorage());

  readonly profile = this.profileSignal.asReadonly();

  readonly avatarUrl = computed(() => {
    const u = this.profileSignal().avatarDataUrl;
    return u && u.trim().length > 0 ? u : null;
  });

  readonly displayName = computed(() => {
    const n = this.profileSignal().displayName?.trim();
    return n && n.length > 0 ? n : 'Kullanıcı';
  });

  /** localStorage ile bellek arasında senkron (çıkış sonrası vb.). */
  reloadFromStorage(): void {
    this.profileSignal.set(this.loadFromStorage());
  }

  /**
   * Giriş / kayıt sonrası: sunucudan gelen ad ve e-postayı uygula.
   * Profil fotoğrafı ve şifre için önce **diskteki** kaydı okur (bellekte sönük kalmış olsa bile).
   */
  mergeAfterLogin(displayNameFromServer: string, emailFromServer?: string | null): void {
    const d = displayNameFromServer.trim() || 'Kullanıcı';
    const mail = (emailFromServer ?? '').trim();
    const disk = this.loadFromStorage();
    const pickAvatar = (a: string | null | undefined) =>
      a && typeof a === 'string' && a.trim().length > 0 ? a.trim() : null;
    this.profileSignal.update((p) => ({
      displayName: d,
      email: mail.length > 0 ? mail : (disk.email || p.email || ''),
      password: disk.password?.length ? disk.password : (p.password ?? ''),
      avatarDataUrl: pickAvatar(disk.avatarDataUrl) ?? pickAvatar(p.avatarDataUrl) ?? null,
    }));
    this.persist();
  }

  patch(part: Partial<UserProfile>): void {
    this.profileSignal.update((p) => ({ ...p, ...part }));
    this.persist();
  }

  saveProfile(next: UserProfile): void {
    this.profileSignal.set({ ...next });
    this.persist();
  }

  private loadFromStorage(): UserProfile {
    const base = defaultProfile();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return base;
      }
      const parsed = JSON.parse(raw) as Partial<UserProfile> | null;
      if (!parsed || typeof parsed !== 'object') {
        return base;
      }
      return {
        displayName: typeof parsed.displayName === 'string' && parsed.displayName.trim() ? parsed.displayName : base.displayName,
        email: typeof parsed.email === 'string' ? parsed.email : '',
        password: typeof parsed.password === 'string' ? parsed.password : '',
        avatarDataUrl:
          typeof parsed.avatarDataUrl === 'string' && parsed.avatarDataUrl.trim().length > 0
            ? parsed.avatarDataUrl.trim()
            : null,
      };
    } catch {
      return base;
    }
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.profileSignal()));
    } catch {
      /* ignore quota / private mode */
    }
  }
}
