import apiClient from './client';
import type { CampusEvent } from '../types/campus-event';

export type EventPayload = Omit<CampusEvent, '_id' | 'owner'>;

export interface EventQueryParams {
  search?: string;
  category?: string;
}

// Tüm etkinlikleri getirir (varsa search ve category parametrelerini API'ye gönderir)
export async function getEvents(params?: EventQueryParams): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search && params.search.trim() !== '') {
    query.search = params.search.trim();
  }
  if (params?.category && params.category !== '' && params.category !== 'Tümü') {
    query.category = params.category;
  }

  const { data } = await apiClient.get<CampusEvent[]>('/events', { params: query });
  return data;
}

// Ana sayfa için yaklaşan etkinlikleri getirir
export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const { data } = await apiClient.get<CampusEvent[]>('/events/upcoming');
  return data;
}

// Tek bir etkinliğin detayını getirir
export async function getEventById(id: string): Promise<CampusEvent> {
  const { data } = await apiClient.get<CampusEvent>(`/events/${id}`);
  return data;
}

// Yeni etkinlik oluşturur
export async function createEvent(payload: EventPayload): Promise<CampusEvent> {
  const { data } = await apiClient.post<CampusEvent>('/events', payload);
  return data;
}

// Mevcut etkinliği günceller
export async function updateEvent(id: string, payload: Partial<EventPayload>): Promise<CampusEvent> {
  const { data } = await apiClient.patch<CampusEvent>(`/events/${id}`, payload);
  return data;
}

// Etkinliği siler
export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}