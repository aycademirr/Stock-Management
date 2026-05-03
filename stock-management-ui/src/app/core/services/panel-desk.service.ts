import { computed, Injectable, signal } from '@angular/core';

export interface DeskItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

const MSG_KEY = 'stockPanelMessages';
const NOTIF_KEY = 'stockPanelNotifications';

@Injectable({ providedIn: 'root' })
export class PanelDeskService {
  private readonly messagesSignal = signal<DeskItem[]>(this.readList(MSG_KEY, () => this.demoMessages()));
  private readonly notificationsSignal = signal<DeskItem[]>(this.readList(NOTIF_KEY, () => this.demoNotifications()));

  readonly messages = this.messagesSignal.asReadonly();
  readonly notifications = this.notificationsSignal.asReadonly();

  readonly unreadMessageCount = computed(() => this.messagesSignal().filter((m) => !m.read).length);

  readonly unreadNotificationCount = computed(() => this.notificationsSignal().filter((n) => !n.read).length);

  markMessageRead(id: string): void {
    this.messagesSignal.update((list) =>
      list.map((m) => (m.id === id ? { ...m, read: true } : m)),
    );
    this.writeList(MSG_KEY, this.messagesSignal());
  }

  markNotificationRead(id: string): void {
    this.notificationsSignal.update((list) =>
      list.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
    this.writeList(NOTIF_KEY, this.notificationsSignal());
  }

  markAllMessagesRead(): void {
    this.messagesSignal.update((list) => list.map((m) => ({ ...m, read: true })));
    this.writeList(MSG_KEY, this.messagesSignal());
  }

  markAllNotificationsRead(): void {
    this.notificationsSignal.update((list) => list.map((n) => ({ ...n, read: true })));
    this.writeList(NOTIF_KEY, this.notificationsSignal());
  }

  private readList(key: string, demo: () => DeskItem[]): DeskItem[] {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        const d = demo();
        this.writeList(key, d);
        return d;
      }
      const arr = JSON.parse(raw) as DeskItem[];
      if (!Array.isArray(arr) || arr.length === 0) {
        const d = demo();
        this.writeList(key, d);
        return d;
      }
      return arr;
    } catch {
      const d = demo();
      this.writeList(key, d);
      return d;
    }
  }

  private writeList(key: string, list: DeskItem[]): void {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  }

  private demoMessages(): DeskItem[] {
    const t = new Date().toISOString();
    return [
      {
        id: 'm1',
        title: 'Depo ekibi',
        detail: 'Yeni sevkiyat etiketleri sisteme işlendi. Kontrol eder misiniz?',
        time: t,
        read: false,
      },
      {
        id: 'm2',
        title: 'Sistem',
        detail: 'Haftalık stok özeti raporu hazır.',
        time: t,
        read: false,
      },
    ];
  }

  private demoNotifications(): DeskItem[] {
    const t = new Date().toISOString();
    return [
      {
        id: 'n1',
        title: 'Kritik stok',
        detail: '3 ürün minimum seviyenin altında.',
        time: t,
        read: false,
      },
      {
        id: 'n2',
        title: 'Senkronizasyon',
        detail: 'Son veri güncellemesi başarıyla tamamlandı.',
        time: t,
        read: true,
      },
    ];
  }
}
