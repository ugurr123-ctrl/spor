import { Capacitor } from '@capacitor/core';
import { LocalNotifications, Weekday, type LocalNotificationSchema } from '@capacitor/local-notifications';
import type { ReminderSettings, WeekdayKey } from '../types';

const WEEKDAYS: Record<WeekdayKey, Weekday> = {
  Pzt: Weekday.Monday, Sal: Weekday.Tuesday, Çar: Weekday.Wednesday,
  Per: Weekday.Thursday, Cum: Weekday.Friday, Cmt: Weekday.Saturday, Paz: Weekday.Sunday,
};
const IDS = Object.values(WEEKDAYS).map(day => 8300 + day);
export function reminderNotifications(settings: ReminderSettings): LocalNotificationSchema[] {
  if (!settings.enabled) return [];
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(settings.time)) throw new Error('Geçerli bir saat seç.');
  const [hour, minute] = settings.time.split(':').map(Number);
  const days = [...new Set(settings.days)].filter(day => WEEKDAYS[day] !== undefined);
  if (days.length === 0) throw new Error('En az bir gün seç.');
  return days.map(day => ({
    id: 8300 + WEEKDAYS[day], title: 'Esne • Kendine zaman ayır',
    body: 'Bugünkü esneme rutinine hazır mısın? Küçük adımlar büyük fark yaratır.',
    schedule: { on: { weekday: WEEKDAYS[day], hour, minute, second: 0 }, repeats: true },
  }));
}
export async function saveNativeReminders(settings: ReminderSettings): Promise<'native' | 'web'> {
  const notifications = reminderNotifications(settings);
  if (!Capacitor.isNativePlatform()) return 'web';
  if (settings.enabled) {
    let permission = await LocalNotifications.checkPermissions();
    if (permission.display === 'prompt' || permission.display === 'prompt-with-rationale') {
      permission = await LocalNotifications.requestPermissions();
    }
    if (permission.display !== 'granted') throw new Error('Bildirim izni kapalı. iPhone Ayarlar’dan Esne bildirimlerine izin ver.');
  }
  const previous = (await LocalNotifications.getPending()).notifications.filter(n => IDS.includes(n.id));
  try {
    await LocalNotifications.cancel({ notifications: IDS.map(id => ({ id })) });
    if (notifications.length) await LocalNotifications.schedule({ notifications });
    const pending = (await LocalNotifications.getPending()).notifications.filter(n => IDS.includes(n.id));
    if (pending.length !== notifications.length || notifications.some(n => !pending.some(p => p.id === n.id))) {
      throw new Error('Hatırlatıcı doğrulanamadı.');
    }
  } catch (error) {
    await LocalNotifications.cancel({ notifications: IDS.map(id => ({ id })) }).catch(() => {});
    if (previous.length) await LocalNotifications.schedule({ notifications: previous }).catch(() => {});
    throw error;
  }
  return 'native';
}
